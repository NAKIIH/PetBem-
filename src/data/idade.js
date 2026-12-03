// Idade a partir da data de nascimento ou de uma idade aproximada informada pelo tutor.
// A idade aproximada é "atualizada" somando o tempo passado desde o dia em que foi informada.
function mesesEntre(inicioIso, fim) {
  const ini = new Date(inicioIso + (inicioIso.length === 10 ? 'T00:00:00' : ''))
  if (Number.isNaN(ini.getTime())) return null
  let meses = (fim.getFullYear() - ini.getFullYear()) * 12 + (fim.getMonth() - ini.getMonth())
  if (fim.getDate() < ini.getDate()) meses -= 1
  return Math.max(0, meses)
}

export function calcularIdade(pet, agora = new Date()) {
  let totalMeses = null
  let aproximada = false
  if (pet.nascimento) {
    totalMeses = mesesEntre(pet.nascimento, agora)
  } else if (pet.idadeAnos != null || pet.idadeMeses != null) {
    const base = (pet.idadeAnos ?? 0) * 12 + (pet.idadeMeses ?? 0)
    const decorrido = pet.idadeInformadaEm ? mesesEntre(pet.idadeInformadaEm, agora) ?? 0 : 0
    totalMeses = base + decorrido
    aproximada = true
  }
  if (totalMeses == null) return null
  return { totalMeses, aproximada }
}

export function formatarIdade(pet, agora = new Date()) {
  const idade = calcularIdade(pet, agora)
  if (!idade) return 'Não informada'
  const anos = Math.floor(idade.totalMeses / 12)
  const meses = idade.totalMeses % 12
  const partes = []
  if (anos > 0) partes.push(`${anos} ${anos === 1 ? 'ano' : 'anos'}`)
  if (meses > 0 || anos === 0) partes.push(`${meses} ${meses === 1 ? 'mês' : 'meses'}`)
  return partes.join(' e ') + (idade.aproximada ? ' (aproximada)' : '')
}

export function formatarPeso(peso) {
  if (!peso || peso.valor == null) return 'Não informado'
  return `${String(peso.valor).replace('.', ',')} ${peso.unidade}`
}

export function formatarData(iso) {
  if (!iso) return ''
  const d = new Date(iso.length === 10 ? iso + 'T00:00:00' : iso)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('pt-BR')
}

export function hojeIso() {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}
