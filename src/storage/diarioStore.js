// Persistência dos registros do Diário em LocalStorage (um registro por animal por dia).
import { isoValido } from '../data/datas.js'
import { novoId } from './ids.js'

export const CHAVE_DIARIO = 'petbem:diario'
const CHAVE_BACKUP_CORROMPIDO = 'petbem:diario-corrompido'
export const EVENTO_DIARIO = 'petbem:diario-mudou'
export const VERSAO_ESQUEMA = 1
export const MAX_ETIQUETAS = 12
export const MAX_ETIQUETA = 30

const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export function normalizarEtiquetas(lista) {
  if (!Array.isArray(lista)) return []
  const vistas = new Set()
  const saida = []
  for (const item of lista) {
    const t = texto(typeof item === 'string' ? item.replace(/\s+/g, ' ') : '', MAX_ETIQUETA)
    const chave = t.toLowerCase()
    if (!t || vistas.has(chave)) continue
    vistas.add(chave)
    saida.push(t)
    if (saida.length >= MAX_ETIQUETAS) break
  }
  return saida
}

export function temConteudo(r) {
  return r.comportamentos.length > 0 || Boolean(r.alimentacao || r.sono || r.atividades || r.estresse || r.observacoes)
}

export function normalizarRegistro(r) {
  if (!r || typeof r !== 'object') return null
  const id = texto(r.id, 60)
  const petId = texto(r.petId, 60)
  if (!id || !petId || !isoValido(r.data)) return null
  const agora = new Date().toISOString()
  return {
    id,
    petId,
    data: r.data,
    comportamentos: normalizarEtiquetas(r.comportamentos),
    alimentacao: texto(r.alimentacao, 1000),
    sono: texto(r.sono, 1000),
    atividades: texto(r.atividades, 1000),
    estresse: texto(r.estresse, 1000),
    observacoes: texto(r.observacoes, 2000),
    criadoEm: texto(r.criadoEm, 40) || agora,
    atualizadoEm: texto(r.atualizadoEm, 40) || texto(r.criadoEm, 40) || agora,
  }
}

// Lê e valida. Nunca lança. Registros vazios, inválidos ou repetidos (mesmo animal e dia) são descartados.
export function carregarDiario() {
  let bruto
  try {
    bruto = localStorage.getItem(CHAVE_DIARIO)
  } catch {
    return { registros: [], aviso: 'indisponivel' }
  }
  if (bruto == null) return { registros: [], aviso: null }
  try {
    const obj = JSON.parse(bruto)
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.registros)) throw new Error('formato')
    if (typeof obj.schemaVersion === 'number' && obj.schemaVersion > VERSAO_ESQUEMA) throw new Error('versao')
    const validos = obj.registros.map(normalizarRegistro).filter((r) => r && temConteudo(r))
    const porChave = new Map()
    for (const r of validos) {
      const k = `${r.petId}|${r.data}`
      const antigo = porChave.get(k)
      if (!antigo || r.atualizadoEm > antigo.atualizadoEm) porChave.set(k, r)
    }
    const registros = [...porChave.values()]
    return { registros, aviso: registros.length < obj.registros.length ? 'parcial' : null }
  } catch {
    try { localStorage.setItem(CHAVE_BACKUP_CORROMPIDO, bruto) } catch { /* sem espaço: segue sem cópia */ }
    return { registros: [], aviso: 'corrompido' }
  }
}

export function salvarDiario(registros) {
  try {
    localStorage.setItem(CHAVE_DIARIO, JSON.stringify({ schemaVersion: VERSAO_ESQUEMA, registros }))
    return true
  } catch {
    return false
  }
}

// Usada ao excluir um animal: apaga os registros dele e avisa o DiarioProvider.
export function removerRegistrosDoPet(petId) {
  const { registros, aviso } = carregarDiario()
  if (aviso === 'corrompido' || aviso === 'indisponivel') return false
  const restantes = registros.filter((r) => r.petId !== petId)
  if (restantes.length === registros.length) return true
  const ok = salvarDiario(restantes)
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENTO_DIARIO))
  return ok
}

export { novoId }
