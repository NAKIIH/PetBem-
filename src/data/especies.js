// Configuração estrutural das espécies (só o que muda os formulários).
// Não contém conteúdo veterinário: vacinação e comportamento são sempre informados pelo tutor.
export const especies = [
  { id: 'cao', plural: 'Cães', rotulo: 'Cão', pesoPadrao: 'kg', raca: { rotulo: 'Raça', dica: 'Ex.: Golden Retriever ou sem raça definida' } },
  { id: 'gato', plural: 'Gatos', rotulo: 'Gato', pesoPadrao: 'kg', raca: { rotulo: 'Raça', dica: 'Ex.: Siamês ou sem raça definida' } },
  { id: 'ave', plural: 'Aves', rotulo: 'Ave doméstica', pesoPadrao: 'g', raca: { rotulo: 'Tipo de ave', dica: 'Ex.: calopsita, periquito, canário' } },
  { id: 'hamster', plural: 'Hamsters', rotulo: 'Hamster', pesoPadrao: 'g', raca: { rotulo: 'Tipo de hamster', dica: 'Ex.: sírio, anão russo' } },
  { id: 'coelho', plural: 'Coelhos', rotulo: 'Coelho', pesoPadrao: 'kg', raca: { rotulo: 'Raça', dica: 'Ex.: Mini Lop' } },
  { id: 'porquinho', plural: 'Porquinhos-da-índia', rotulo: 'Porquinho-da-índia', pesoPadrao: 'g', raca: { rotulo: 'Raça', dica: 'Ex.: Abissínio, Peruano' } },
  { id: 'miniporco', plural: 'Mini porcos', rotulo: 'Mini porco', pesoPadrao: 'kg', raca: { rotulo: 'Raça', dica: 'Ex.: se souber' } },
]

export const sexos = [
  { id: 'femea', rotulo: 'Fêmea' },
  { id: 'macho', rotulo: 'Macho' },
  { id: 'nao-informado', rotulo: 'Prefiro não informar' },
]

export const unidadesPeso = ['kg', 'g']

export const obterEspecie = (id) => especies.find((e) => e.id === id)
export const rotuloEspecie = (id) => obterEspecie(id)?.rotulo ?? 'Espécie não informada'
export const rotuloSexo = (id) => sexos.find((s) => s.id === id)?.rotulo ?? 'Prefiro não informar'
