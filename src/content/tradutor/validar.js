const texto = (v) => typeof v === 'string' && v.trim().length > 0
const CAMPOS = ['id', 'titulo', 'imagem', 'resumo', 'significado', 'comoIdentificar', 'oQueFazer', 'oQueEvitar', 'quandoProcurarVeterinario']

// Revisão profissional registrada em src/content/tradutor/<especie>.js. Nada é marcado como validado automaticamente.
export function validarRevisao(dados) {
  return Boolean(
    dados && dados.validado === true && texto(dados.validadoPor) && /^\d{4}-\d{2}-\d{2}$/.test(dados.validadoEm ?? ''),
  )
}

// Lista de problemas de um comportamento do JSON (vazia = válido). Só checa o esquema, nunca o texto.
export function validarComportamento(c) {
  if (!c || typeof c !== 'object') return ['comportamento inválido']
  const p = CAMPOS.filter((k) => !texto(c[k])).map((k) => `campo "${k}" ausente ou vazio`)
  if (c.grupo != null && !texto(c.grupo)) p.push('campo "grupo" vazio')
  return p
}

// Devolve { itens, problemas }: itens válidos (ids únicos) e mensagens sobre os descartados.
export function validarEspecieJson(dados, idEsperado) {
  const problemas = []
  if (!dados || typeof dados !== 'object' || !Array.isArray(dados.comportamentos)) return { itens: [], fontes: [], problemas: ['formato inválido'] }
  if (dados.id !== idEsperado) problemas.push(`id "${dados.id}" diferente do índice "${idEsperado}"`)
  const vistos = new Set()
  const itens = []
  dados.comportamentos.forEach((c, i) => {
    const m = validarComportamento(c)
    if (!m.length && vistos.has(c.id)) m.push('id repetido')
    if (m.length) problemas.push(`item ${c?.id ?? `#${i + 1}`}: ${m.join('; ')}`)
    else { vistos.add(c.id); itens.push(c) }
  })
  const fontes = (Array.isArray(dados.fontes) ? dados.fontes : []).filter((u) => texto(u) && /^https?:\/\//.test(u))
  return { itens, fontes, problemas }
}
