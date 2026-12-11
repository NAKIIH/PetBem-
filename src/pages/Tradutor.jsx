import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PageLayout from '../components/PageLayout.jsx'
import TradutorVazio from '../components/illustrations/TradutorVazio.jsx'
import ComportamentoCard from '../components/tradutor/ComportamentoCard.jsx'
import ComportamentoPainel from '../components/tradutor/ComportamentoPainel.jsx'
import { usePets } from '../context/PetsContext.jsx'
import { carregarEspecie, carregarIndice, indiceParaPerfil, obterRevisao, perfilParaIndice } from '../content/tradutor/index.js'
import './Tradutor.css'

const CONSULTA_CELULAR = '(max-width: 47.99em)'

function useCelular() {
  const [celular, setCelular] = useState(() => window.matchMedia?.(CONSULTA_CELULAR).matches ?? false)
  useEffect(() => {
    const m = window.matchMedia?.(CONSULTA_CELULAR)
    if (!m) return
    const f = () => setCelular(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return celular
}

// Carrega um recurso assíncrono e descarta respostas de uma escolha anterior (troca rápida de espécie).
function useCarga(chave, carregar) {
  const [estado, setEstado] = useState({ chave: null, status: 'carregando' })
  const [tentativa, setTentativa] = useState(0)
  useEffect(() => {
    if (chave == null) return
    let ativo = true
    setEstado({ chave, status: 'carregando' })
    carregar().then(
      (dados) => ativo && setEstado({ chave, status: 'ok', dados }),
      () => ativo && setEstado({ chave, status: 'erro' }),
    )
    return () => { ativo = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave, tentativa])
  const atual = estado.chave === chave ? estado : { status: 'carregando' }
  return { ...atual, tentarDeNovo: () => setTentativa((n) => n + 1) }
}

const Carregando = ({ texto }) => <p className="tradutor__estado" role="status">{texto}</p>
const Erro = ({ texto, onTentar }) => (
  <div className="tradutor__estado tradutor__estado--erro" role="alert">
    <p>{texto}</p>
    <button type="button" className="filtro" onClick={onTentar}>Tentar de novo</button>
  </div>
)

export default function Tradutor() {
  const { activePet } = usePets()
  const celular = useCelular()
  const indice = useCarga('indice', carregarIndice)
  // O animal ativo só sugere a espécie inicial. Escolher outra espécie aqui nunca altera o animal ativo.
  const [escolhida, setEscolhida] = useState(() => perfilParaIndice[activePet?.especie] ?? null)
  const [grupo, setGrupo] = useState('todos')
  const [itemId, setItemId] = useState(null)
  const retorno = useRef(null)

  const entradas = indice.status === 'ok' ? indice.dados.especies : []
  const entrada = entradas.find((e) => e.id === escolhida) ?? entradas[0] ?? null
  const especieId = entrada?.id ?? null
  const rotuloEspecie = entrada?.titulo ?? ''

  const dados = useCarga(especieId, () => carregarEspecie(entrada))
  const revisao = obterRevisao(indiceParaPerfil[especieId])

  const itens = dados.status === 'ok' ? dados.dados.itens : []
  const grupos = useMemo(() => [...new Set(itens.map((i) => i.grupo).filter(Boolean))], [itens])
  const visiveis = itens.filter((i) => grupo === 'todos' || i.grupo === grupo)
  const item = visiveis.find((i) => i.id === itemId) ?? null

  const trocarEspecie = (id) => { setEscolhida(id); setGrupo('todos'); setItemId(null) }
  const filtrar = (g) => {
    setGrupo(g)
    setItemId((atual) => (itens.some((i) => i.id === atual && (g === 'todos' || i.grupo === g)) ? atual : null))
  }
  const abrir = useCallback((id, botao) => { retorno.current = botao; setItemId(id) }, [])
  const fechar = useCallback(() => setItemId(null), [])

  // Desktop: Esc fecha o painel lateral (no celular o <dialog> já cuida disso).
  useEffect(() => {
    if (celular || !itemId) return
    const f = (e) => { if (e.key === 'Escape') { setItemId(null); retorno.current?.focus?.() } }
    document.addEventListener('keydown', f)
    return () => document.removeEventListener('keydown', f)
  }, [celular, itemId])

  const aviso = indice.status === 'ok' && indice.dados.aviso
  const emPreparacao = indice.status === 'ok' && !revisao.publicavel

  return (
    <PageLayout
      rotulo="Ferramenta"
      titulo="Tradutor de comportamento"
      descricao="Explore posturas e expressões dos animais e entenda o que elas podem sinalizar. Não precisa de cadastro."
      tom="#F6E3D2"
    >
      {indice.status === 'carregando' && <Carregando texto="Carregando espécies…" />}
      {indice.status === 'erro' && <Erro texto="Não foi possível carregar o Tradutor. Verifique a conexão e tente novamente." onTentar={indice.tentarDeNovo} />}

      {indice.status === 'ok' && (
        <fieldset className="especies">
          <legend className="especies__legenda">Escolha a espécie</legend>
          <div className="especies__lista">
            {entradas.map((e) => (
              <label key={e.id} className="especie">
                <input type="radio" name="especie-tradutor" value={e.id} checked={e.id === especieId} onChange={() => trocarEspecie(e.id)} />
                <span>{e.titulo}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {emPreparacao && (
        <section className="vazio" aria-labelledby="tradutor-vazio-titulo">
          <TradutorVazio />
          <h2 id="tradutor-vazio-titulo">Conteúdo sobre {rotuloEspecie.toLowerCase()} em preparação</h2>
          <p>Estamos aguardando a revisão profissional deste conteúdo para não mostrar informação incorreta. Cada espécie tem sinais próprios, e por isso não usamos o que vale para outra.</p>
          <p>Enquanto isso, observe o contexto e converse com um médico-veterinário em caso de dúvida.</p>
        </section>
      )}

      {indice.status === 'ok' && revisao.publicavel && (
        <>
          {!revisao.revisado && (
            <p className="tradutor__previa" role="note">
              Conteúdo educativo ainda sem revisão veterinária profissional. Não substitui a avaliação de um médico-veterinário.
            </p>
          )}
          {dados.status === 'carregando' && <Carregando texto={`Carregando ${rotuloEspecie.toLowerCase()}…`} />}
          {dados.status === 'erro' && <Erro texto={`Não foi possível carregar o conteúdo sobre ${rotuloEspecie.toLowerCase()}.`} onTentar={dados.tentarDeNovo} />}
          {dados.status === 'ok' && (
            <div className="tradutor">
              <div className="tradutor__biblioteca">
                <h2 className="tradutor__titulo">Comportamentos de {rotuloEspecie.toLowerCase()}</h2>

                {grupos.length > 1 && (
                  <div className="filtros" role="group" aria-label="Filtrar por grupo">
                    {['todos', ...grupos].map((g) => (
                      <button key={g} type="button" className="filtro" aria-pressed={grupo === g} onClick={() => filtrar(g)}>
                        {g === 'todos' ? 'Todos' : g.charAt(0).toUpperCase() + g.slice(1)}
                      </button>
                    ))}
                  </div>
                )}

                <ul className="posturas">
                  {visiveis.map((i) => (
                    <li key={i.id}><ComportamentoCard item={i} selecionado={i.id === itemId} onAbrir={abrir} /></li>
                  ))}
                </ul>
              </div>

              <ComportamentoPainel item={item} fontes={dados.dados.fontes} revisao={revisao} modal={celular} onFechar={fechar} retorno={retorno} />
            </div>
          )}
        </>
      )}

      <aside className="lembrete" aria-label="Lembretes importantes">
        <p><strong>Lembre-se: o contexto importa.</strong> Um único comportamento não determina um diagnóstico. Considere o ambiente, a situação, o histórico do seu pet e outros sinais.</p>
        <p>{aviso || 'O PetBem é um conteúdo educativo. Consulte sempre um médico-veterinário em caso de dúvidas sobre a saúde do seu pet.'}</p>
      </aside>
    </PageLayout>
  )
}
