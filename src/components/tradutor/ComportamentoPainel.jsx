import { useEffect, useRef } from 'react'
import Ilustracao from './Ilustracao.jsx'
import { urlPublica } from '../../content/tradutor/index.js'
import { formatarData } from '../../data/idade.js'

const secoes = [
  ['significado', 'O que pode indicar'],
  ['comoIdentificar', 'Como identificar'],
  ['oQueFazer', 'O que fazer'],
  ['oQueEvitar', 'O que evitar'],
  ['quandoProcurarVeterinario', 'Quando procurar um veterinário'],
]
const nomeFonte = (u) => { try { return new URL(u).hostname.replace(/^www\./, '') } catch { return u } }

function Conteudo({ item, fontes, revisao, titleId }) {
  return (
    <>
      <div className="detalhe__arte"><Ilustracao src={urlPublica(item.imagem)} alt={`Ilustração: ${item.titulo}`} /></div>
      <h2 id={titleId}>{item.titulo}</h2>
      <p className="detalhe__resumo">{item.resumo}</p>
      {secoes.map(([campo, rotulo]) => (
        <div key={campo}>
          <h3>{rotulo}</h3>
          <p>{item[campo]}</p>
        </div>
      ))}
      {fontes.length > 0 && (
        <div className="detalhe__fonte">
          <h3>Leitura complementar</h3>
          <p>Fontes gerais sobre a espécie; não validam cada comportamento individualmente.</p>
          <ul className="detalhe__lista">
            {fontes.map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{nomeFonte(u)}<span className="sr-only"> (abre em nova aba)</span></a></li>)}
          </ul>
        </div>
      )}
      {revisao.revisado && <p className="detalhe__fonte">Conteúdo revisado por {revisao.validadoPor} em {formatarData(revisao.validadoEm)}.</p>}
    </>
  )
}

// Painel reutilizável. Desktop: lateral fixa na página. Celular (modal): painel inferior em <dialog> nativo
// (foco preso, Esc fecha), com rolagem e botão de fechar; o foco volta ao card de origem.
export default function ComportamentoPainel({ item, fontes, revisao, modal, onFechar, retorno }) {
  const ref = useRef(null)
  const titleId = 'detalhe-titulo'

  useEffect(() => {
    const d = ref.current
    if (!modal || !item || !d) return
    if (!d.open) d.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [modal, item])

  const fechar = () => { onFechar(); retorno?.current?.focus?.() }

  if (modal) {
    if (!item) return null
    return (
      <dialog ref={ref} className="painel-inferior" aria-labelledby={titleId} onClose={fechar}
        onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
        <button type="button" className="painel-inferior__fechar" onClick={() => ref.current.close()}>Fechar</button>
        <div className="painel-inferior__corpo"><Conteudo item={item} fontes={fontes} revisao={revisao} titleId={titleId} /></div>
      </dialog>
    )
  }
  return (
    <section className="detalhe" aria-live="polite" aria-labelledby={titleId}>
      {item ? (
        <>
          <button type="button" className="detalhe__fechar" onClick={fechar}>Fechar</button>
          <Conteudo item={item} fontes={fontes} revisao={revisao} titleId={titleId} />
        </>
      ) : (
        <>
          <h2 id={titleId}>Escolha um comportamento</h2>
          <p className="texto-editavel__vazio">Selecione um card e toque em “Saiba mais” para ler a explicação aqui.</p>
        </>
      )}
    </section>
  )
}
