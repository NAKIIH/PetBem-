// Categorias de sinais exibidas no Tradutor (rótulos neutros; não são diagnósticos).
export const categorias = [
  { id: 'relaxamento', rotulo: 'Relaxamento' },
  { id: 'medo', rotulo: 'Medo' },
  { id: 'estresse', rotulo: 'Estresse' },
  { id: 'desconforto', rotulo: 'Desconforto' },
  { id: 'interacao-social', rotulo: 'Interação social' },
]

export const rotuloCategoria = (id) => categorias.find((c) => c.id === id)?.rotulo ?? ''
