import cao from './cao.js'
import gato from './gato.js'
import ave from './ave.js'
import hamster from './hamster.js'
import coelho from './coelho.js'
import porquinho from './porquinho.js'
import miniporco from './miniporco.js'
import { validarRevisao } from './validar.js'
import { MODO_PROTOTIPO } from './config.js'

export { carregarIndice, carregarEspecie, perfilParaIndice, indiceParaPerfil, urlPublica } from './carregador.js'

const porEspecie = { cao, gato, ave, hamster, coelho, porquinho, miniporco }

// Estado de revisão profissional da espécie (id do perfil). `revisado` só é true com revisão registrada.
// Sem revisão, o conteúdo aparece apenas no modo protótipo (config.js) ou em npm run dev, sempre com aviso.
export function obterRevisao(perfilId) {
  const d = porEspecie[perfilId]
  const revisado = validarRevisao(d)
  return { revisado, publicavel: revisado || MODO_PROTOTIPO || Boolean(import.meta.env.DEV), validadoPor: d?.validadoPor ?? '', validadoEm: d?.validadoEm ?? '' }
}
