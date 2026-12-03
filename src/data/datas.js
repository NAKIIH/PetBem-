// Utilitários de data (sempre em horário local, formato ISO "AAAA-MM-DD").
const pad = (n) => String(n).padStart(2, '0')

export const paraIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function deIso(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

export function isoValido(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  return paraIso(deIso(s)) === s
}

export function somarDias(iso, n) {
  const d = deIso(iso)
  d.setDate(d.getDate() + n)
  return paraIso(d)
}

// Mesmo dia do mês deslocado em `delta` meses (ajusta para o último dia se o mês for mais curto).
export function somarMeses(iso, delta) {
  const d = deIso(iso)
  const alvo = new Date(d.getFullYear(), d.getMonth() + delta, 1)
  const ultimo = new Date(alvo.getFullYear(), alvo.getMonth() + 1, 0).getDate()
  alvo.setDate(Math.min(d.getDate(), ultimo))
  return paraIso(alvo)
}

export const dataLonga = (iso) => deIso(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export function tituloMes(ano, mes) {
  const t = new Date(ano, mes, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  return t.charAt(0).toUpperCase() + t.slice(1)
}

export const diasSemana = [
  { curto: 'dom', longo: 'domingo' },
  { curto: 'seg', longo: 'segunda-feira' },
  { curto: 'ter', longo: 'terça-feira' },
  { curto: 'qua', longo: 'quarta-feira' },
  { curto: 'qui', longo: 'quinta-feira' },
  { curto: 'sex', longo: 'sexta-feira' },
  { curto: 'sáb', longo: 'sábado' },
]

// Semanas do mês (domingo a sábado). Células fora do mês são null.
export function semanasDoMes(ano, mes) {
  const primeiro = new Date(ano, mes, 1).getDay()
  const total = new Date(ano, mes + 1, 0).getDate()
  const celulas = Array(primeiro).fill(null)
  for (let d = 1; d <= total; d++) celulas.push(`${ano}-${pad(mes + 1)}-${pad(d)}`)
  while (celulas.length % 7 !== 0) celulas.push(null)
  const semanas = []
  for (let i = 0; i < celulas.length; i += 7) semanas.push(celulas.slice(i, i + 7))
  return semanas
}
