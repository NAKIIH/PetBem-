import Ilustracao from './Ilustracao.jsx'
import { urlPublica } from '../../content/tradutor/index.js'

// Card reutilizável: título, imagem, resumo e "Saiba mais". Funciona para qualquer espécie.
export default function ComportamentoCard({ item, selecionado, onAbrir }) {
  return (
    <button type="button" className="postura" aria-pressed={selecionado} aria-label={`${item.titulo}: saiba mais`} onClick={(e) => onAbrir(item.id, e.currentTarget)}>
      <span className="postura__arte"><Ilustracao src={urlPublica(item.imagem)} alt="" /></span>
      <span className="postura__titulo">{item.titulo}</span>
      <span className="postura__resumo">{item.resumo}</span>
      <span className="postura__mais" aria-hidden="true">Saiba mais</span>
    </button>
  )
}
