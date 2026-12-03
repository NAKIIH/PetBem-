// Persistência dos animais em LocalStorage (dados pequenos, versionados e validados).
// As fotos ficam em IndexedDB (ver fotoStore.js). Registros do Diário (Etapa 4) usarão outra chave.
import { especies, sexos, unidadesPeso } from '../data/especies.js'
import { novoId } from './ids.js'

export const CHAVE = 'petbem:dados'
const CHAVE_BACKUP_CORROMPIDO = 'petbem:dados-corrompidos'
export const VERSAO_ESQUEMA = 1

const ids = (lista) => lista.map((i) => i.id)
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const numeroOuNulo = (v, min, max) => (typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max ? v : null)
const dataIso = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v) && !Number.isNaN(Date.parse(v)) ? v : '')

function normalizarVacina(v) {
  if (!v || typeof v !== 'object') return null
  const nome = texto(v.nome, 80)
  if (!nome) return null
  return { id: texto(v.id, 60) || novoId(), nome, data: dataIso(v.data), observacao: texto(v.observacao, 300) }
}

// Devolve um animal válido ou null. Campos opcionais inválidos são limpos, não rejeitam o animal.
export function normalizarPet(p) {
  if (!p || typeof p !== 'object') return null
  const id = texto(p.id, 60)
  const nome = texto(p.nome, 40)
  if (!id || !nome || !ids(especies).includes(p.especie)) return null
  const unidade = unidadesPeso.includes(p.peso?.unidade) ? p.peso.unidade : 'kg'
  return {
    id,
    nome,
    especie: p.especie,
    raca: texto(p.raca, 60),
    nascimento: dataIso(p.nascimento),
    idadeAnos: numeroOuNulo(p.idadeAnos, 0, 60),
    idadeMeses: numeroOuNulo(p.idadeMeses, 0, 11),
    idadeInformadaEm: dataIso(p.idadeInformadaEm),
    peso: { valor: numeroOuNulo(p.peso?.valor, 0.001, 9999), unidade },
    sexo: ids(sexos).includes(p.sexo) ? p.sexo : 'nao-informado',
    fotoAtualizadaEm: typeof p.fotoAtualizadaEm === 'number' ? p.fotoAtualizadaEm : null,
    vacinas: Array.isArray(p.vacinas) ? p.vacinas.map(normalizarVacina).filter(Boolean) : [],
    caracteristicas: texto(p.caracteristicas, 1000),
    sensibilidades: texto(p.sensibilidades, 1000),
    observacoes: texto(p.observacoes, 2000),
    criadoEm: texto(p.criadoEm, 40) || new Date().toISOString(),
  }
}

const vazio = () => ({ pets: [], activePetId: null })

// Lê e valida. Nunca lança: devolve { dados, aviso }.
// Em caso de dado ilegível, guarda uma cópia do texto original antes de qualquer nova gravação.
export function carregar() {
  let bruto = null
  try {
    bruto = localStorage.getItem(CHAVE)
  } catch {
    return { dados: vazio(), aviso: 'indisponivel' }
  }
  if (bruto == null) return { dados: vazio(), aviso: null }
  try {
    const obj = JSON.parse(bruto)
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.pets)) throw new Error('formato')
    if (typeof obj.schemaVersion === 'number' && obj.schemaVersion > VERSAO_ESQUEMA) throw new Error('versao')
    const pets = obj.pets.map(normalizarPet).filter(Boolean)
    const unicos = pets.filter((p, i) => pets.findIndex((q) => q.id === p.id) === i)
    const activePetId = unicos.some((p) => p.id === obj.activePetId) ? obj.activePetId : unicos[0]?.id ?? null
    return { dados: { pets: unicos, activePetId }, aviso: unicos.length < obj.pets.length ? 'parcial' : null }
  } catch {
    try { localStorage.setItem(CHAVE_BACKUP_CORROMPIDO, bruto) } catch { /* sem espaço: segue sem cópia */ }
    return { dados: vazio(), aviso: 'corrompido' }
  }
}

// Devolve true se gravou, false se falhou (cota cheia, modo privado, etc.).
export function salvar({ pets, activePetId }) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ schemaVersion: VERSAO_ESQUEMA, pets, activePetId }))
    return true
  } catch {
    return false
  }
}
