import { validarEspecieJson } from './validar.js'

// IDs do perfil (Meu Pet/Diário) -> IDs do índice de public/tradutor/. Os IDs do perfil não mudam.
export const perfilParaIndice = {
  cao: 'cachorros', gato: 'gatos', ave: 'calopsitas', hamster: 'hamsters',
  coelho: 'coelhos', porquinho: 'porquinhos-da-india', miniporco: 'mini-porcos',
}
export const indiceParaPerfil = Object.fromEntries(Object.entries(perfilParaIndice).map(([p, i]) => [i, p]))

// Caminhos do JSON começam com "/"; BASE_URL mantém tudo funcionando em subpasta (GitHub Pages).
export const urlPublica = (caminho) => `${import.meta.env.BASE_URL}${String(caminho).replace(/^\/+/, '')}`

const cache = new Map()
function buscar(chave, caminho, tratar) {
  if (!cache.has(chave)) {
    const p = fetch(urlPublica(caminho))
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() })
      .then(tratar)
      .catch((e) => { cache.delete(chave); throw e }) // falha não fica em cache: "Tentar de novo" refaz o pedido
    cache.set(chave, p)
  }
  return cache.get(chave)
}

export const carregarIndice = () =>
  buscar('indice', 'tradutor/index.json', (d) => {
    if (!d || !Array.isArray(d.especies) || d.especies.length === 0) throw new Error('índice inválido')
    return { aviso: typeof d.aviso === 'string' ? d.aviso : '', especies: d.especies.filter((e) => e?.id && e?.arquivo && e?.titulo) }
  })

// Carrega só a espécie escolhida (sob demanda).
export const carregarEspecie = (entrada) =>
  buscar(entrada.id, entrada.arquivo, (d) => {
    const { itens, fontes, problemas } = validarEspecieJson(d, entrada.id)
    if (import.meta.env.DEV && problemas.length) console.warn(`[Tradutor] ${entrada.id}:\n- ${problemas.join('\n- ')}`)
    if (itens.length === 0) throw new Error('nenhum comportamento válido')
    if (import.meta.env.DEV && entrada.quantidade && entrada.quantidade !== itens.length) {
      console.warn(`[Tradutor] ${entrada.id}: índice informa ${entrada.quantidade}, válidos ${itens.length}`)
    }
    return { titulo: d.titulo ?? entrada.titulo, fontes, itens }
  })
