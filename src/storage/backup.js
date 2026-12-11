// Backup e restauração (JSON): fichas, registros do Diário e fotos num único arquivo.
// Formato: { app:'petbem', tipo:'backup', schemaVersion, exportadoEm, pets, activePetId, registros, fotos:{ [petId]: 'data:image/...' } }
import { CHAVE, normalizarPet, salvar } from './petStore.js'
import { CHAVE_DIARIO, normalizarRegistro, salvarDiario, temConteudo } from './diarioStore.js'
import { listarIdsFotos, obterFoto, removerFoto, salvarFoto } from './fotoStore.js'

export const VERSAO_BACKUP = 1
export const TAMANHO_MAX_ARQUIVO = 30 * 1024 * 1024 // 30 MB
const CHAVE_ULTIMO_BACKUP = 'petbem:ultimo-backup'
const MAX_FOTO_CHARS = 4_000_000 // ~3 MB de imagem; as fotos do PetBem têm poucas dezenas de KB
const PREFIXO = /^data:image\/(jpeg|png|webp);base64,/

// ---------- fotos <-> texto ----------
export function blobParaDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader()
    leitor.onload = () => resolve(leitor.result)
    leitor.onerror = () => reject(leitor.error)
    leitor.readAsDataURL(blob)
  })
}

export function dataUrlParaBlob(dataUrl) {
  const [cabeca, base64] = dataUrl.split(',')
  const tipo = cabeca.match(/^data:([^;]+);/)[1]
  const binario = atob(base64)
  const bytes = new Uint8Array(binario.length)
  for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i)
  return new Blob([bytes], { type: tipo })
}

// Confere o formato e os primeiros bytes (JPEG, PNG ou WebP) sem decodificar tudo.
function fotoValida(valor) {
  if (typeof valor !== 'string' || valor.length > MAX_FOTO_CHARS) return false
  const m = valor.match(PREFIXO)
  if (!m) return false
  const base64 = valor.slice(m[0].length)
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) return false
  try {
    const inicio = atob(base64.slice(0, 16))
    const bytes = [...inicio].map((c) => c.charCodeAt(0))
    if (m[1] === 'jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8
    if (m[1] === 'png') return bytes[0] === 0x89 && inicio.slice(1, 4) === 'PNG'
    return inicio.slice(0, 4) === 'RIFF' && inicio.slice(8, 12) === 'WEBP'
  } catch {
    return false
  }
}

// ---------- exportar ----------
// Usa o estado atual da aplicação (funciona mesmo se o navegador não deixar gravar no LocalStorage).
export async function montarBackup({ pets, activePetId, registros }) {
  const fotos = {}
  let fotosNaoIncluidas = 0
  for (const pet of pets) {
    if (!pet.fotoAtualizadaEm) continue
    try {
      const blob = await obterFoto(pet.id)
      if (blob) fotos[pet.id] = await blobParaDataUrl(blob)
      else fotosNaoIncluidas += 1
    } catch {
      fotosNaoIncluidas += 1
    }
  }
  const backup = {
    app: 'petbem',
    tipo: 'backup',
    schemaVersion: VERSAO_BACKUP,
    exportadoEm: new Date().toISOString(),
    pets,
    activePetId,
    registros,
    fotos,
  }
  return { backup, fotosNaoIncluidas }
}

export function nomeArquivoBackup(agora = new Date()) {
  const p = (n) => String(n).padStart(2, '0')
  return `petbem-backup-${agora.getFullYear()}-${p(agora.getMonth() + 1)}-${p(agora.getDate())}.json`
}

export function baixarBackup(backup, nome = nomeArquivoBackup()) {
  const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return nome
}

export function registrarUltimoBackup() {
  try { localStorage.setItem(CHAVE_ULTIMO_BACKUP, new Date().toISOString()) } catch { /* sem espaço: só não mostra a data */ }
}

export function obterUltimoBackup() {
  try { return localStorage.getItem(CHAVE_ULTIMO_BACKUP) } catch { return null }
}

// ---------- validar ----------
const erro = (codigo, mensagem) => ({ ok: false, codigo, mensagem })

// Recebe o texto do arquivo. Nunca lança. Devolve { ok:true, dados, resumo } ou { ok:false, codigo, mensagem }.
export function validarBackup(texto) {
  let obj
  try {
    obj = JSON.parse(texto)
  } catch {
    return erro('json', 'Não foi possível ler este arquivo. Ele precisa ser um backup do PetBem (.json) sem alterações.')
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) || obj.app !== 'petbem' || obj.tipo !== 'backup') {
    return erro('nao-petbem', 'Este arquivo não parece ser um backup do PetBem.')
  }
  if (typeof obj.schemaVersion !== 'number' || !Number.isInteger(obj.schemaVersion) || obj.schemaVersion < 1) {
    return erro('invalido', 'O backup está incompleto: a versão do arquivo não foi encontrada.')
  }
  if (obj.schemaVersion > VERSAO_BACKUP) {
    return erro('versao-nova', 'Este backup foi criado por uma versão mais nova do PetBem. Atualize o site e tente de novo.')
  }
  if (!Array.isArray(obj.pets)) return erro('invalido', 'O backup está incompleto: a lista de animais não foi encontrada.')

  const ignorados = { pets: 0, registros: 0, fotos: 0 }

  // animais
  const idsVistos = new Set()
  let pets = []
  for (const bruto of obj.pets) {
    const pet = normalizarPet(bruto)
    if (!pet || idsVistos.has(pet.id)) { ignorados.pets += 1; continue }
    idsVistos.add(pet.id)
    pets.push(pet)
  }

  // fotos: só de animais válidos e com formato de imagem reconhecido
  const fotosBrutas = obj.fotos && typeof obj.fotos === 'object' && !Array.isArray(obj.fotos) ? obj.fotos : {}
  const fotos = {}
  for (const [id, valor] of Object.entries(fotosBrutas)) {
    if (idsVistos.has(id) && fotoValida(valor)) fotos[id] = valor
    else ignorados.fotos += 1
  }
  pets = pets.map((p) => ({ ...p, fotoAtualizadaEm: fotos[p.id] ? p.fotoAtualizadaEm ?? Date.now() : null }))

  // registros do Diário: precisam ter conteúdo e pertencer a um animal do backup; um por animal por dia
  const registrosBrutos = Array.isArray(obj.registros) ? obj.registros : []
  const porChave = new Map()
  for (const bruto of registrosBrutos) {
    const r = normalizarRegistro(bruto)
    if (!r || !temConteudo(r) || !idsVistos.has(r.petId)) { ignorados.registros += 1; continue }
    const k = `${r.petId}|${r.data}`
    const antigo = porChave.get(k)
    if (antigo) ignorados.registros += 1
    if (!antigo || r.atualizadoEm > antigo.atualizadoEm) porChave.set(k, r)
  }
  const registros = [...porChave.values()]

  if (pets.length === 0 && registros.length === 0) {
    return erro('vazio', 'Este backup não tem nenhum animal nem registro para importar.')
  }

  const activePetId = pets.some((p) => p.id === obj.activePetId) ? obj.activePetId : pets[0]?.id ?? null
  return {
    ok: true,
    dados: { pets, activePetId, registros, fotos },
    resumo: {
      pets: pets.length,
      registros: registros.length,
      fotos: Object.keys(fotos).length,
      ignorados,
      exportadoEm: typeof obj.exportadoEm === 'string' ? obj.exportadoEm : null,
    },
  }
}

// ---------- restaurar ----------
// Substitui TODOS os dados atuais. Ordem pensada para não perder nada se algo falhar:
// 1) grava animais e Diário (com reversão das duas chaves se uma falhar);
// 2) grava as fotos; se alguma falhar, o animal fica sem foto e o aviso é devolvido;
// 3) só então apaga fotos de animais que não existem mais.
export async function restaurarBackup({ pets, activePetId, registros, fotos }) {
  let antigoPets = null
  let antigoDiario = null
  try {
    antigoPets = localStorage.getItem(CHAVE)
    antigoDiario = localStorage.getItem(CHAVE_DIARIO)
  } catch {
    return { ok: false, motivo: 'gravacao' }
  }
  const reverter = () => {
    try {
      for (const [chave, valor] of [[CHAVE, antigoPets], [CHAVE_DIARIO, antigoDiario]]) {
        if (valor == null) localStorage.removeItem(chave)
        else localStorage.setItem(chave, valor)
      }
    } catch { /* nada mais a fazer */ }
  }

  if (!salvar({ pets, activePetId }) || !salvarDiario(registros)) {
    reverter()
    return { ok: false, motivo: 'gravacao' }
  }

  let fotosNaoSalvas = 0
  const semFoto = new Set()
  for (const [id, dataUrl] of Object.entries(fotos)) {
    try {
      await salvarFoto(id, dataUrlParaBlob(dataUrl))
    } catch {
      fotosNaoSalvas += 1
      semFoto.add(id)
    }
  }
  if (semFoto.size > 0) {
    salvar({ pets: pets.map((p) => (semFoto.has(p.id) ? { ...p, fotoAtualizadaEm: null } : p)), activePetId })
  }

  try {
    const manter = new Set(Object.keys(fotos))
    for (const id of await listarIdsFotos()) if (!manter.has(id)) await removerFoto(id)
  } catch { /* limpeza opcional */ }

  return { ok: true, fotosNaoSalvas }
}

