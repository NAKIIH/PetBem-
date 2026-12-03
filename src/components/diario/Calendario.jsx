import { useEffect, useId, useRef, useState } from 'react'
import { dataLonga, deIso, diasSemana, paraIso, semanasDoMes, somarDias, somarMeses, tituloMes } from '../../data/datas.js'

// Calendário mensal. Dias com registro têm marcador e texto para leitor de tela.
// Teclado: setas (dia/semana), Home/End (início/fim da semana), PageUp/PageDown (mês), Enter/Espaço seleciona.
export default function Calendario({ selecionada, hoje, datasComRegistro, onSelecionar }) {
  const uid = useId()
  const [vis, setVis] = useState(() => { const d = deIso(selecionada); return { ano: d.getFullYear(), mes: d.getMonth() } })
  const [foco, setFoco] = useState(selecionada)
  const moverFoco = useRef(false)

  // Acompanha a data selecionada de fora (ex.: "Ver no calendário", novo registro).
  useEffect(() => {
    const d = deIso(selecionada)
    setVis({ ano: d.getFullYear(), mes: d.getMonth() })
    setFoco(selecionada)
  }, [selecionada])

  useEffect(() => {
    if (!moverFoco.current) return
    moverFoco.current = false
    document.querySelector(`[data-iso="${foco}"]`)?.focus()
  }, [foco, vis])

  const semanas = semanasDoMes(vis.ano, vis.mes)
  const primeiroDoMes = paraIso(new Date(vis.ano, vis.mes, 1))
  const focoNoMes = foco.startsWith(`${primeiroDoMes.slice(0, 7)}-`) ? foco : primeiroDoMes

  const irPara = (iso) => {
    const d = deIso(iso)
    setVis({ ano: d.getFullYear(), mes: d.getMonth() })
    setFoco(iso)
  }
  const mudarMes = (delta) => irPara(somarMeses(focoNoMes, delta))

  const aoTeclar = (e) => {
    const passos = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
    const diaSemana = deIso(focoNoMes).getDay()
    let novo = null
    if (e.key in passos) novo = somarDias(focoNoMes, passos[e.key])
    else if (e.key === 'Home') novo = somarDias(focoNoMes, -diaSemana)
    else if (e.key === 'End') novo = somarDias(focoNoMes, 6 - diaSemana)
    else if (e.key === 'PageUp') novo = somarMeses(focoNoMes, -1)
    else if (e.key === 'PageDown') novo = somarMeses(focoNoMes, 1)
    if (!novo) return
    e.preventDefault()
    moverFoco.current = true
    irPara(novo)
  }

  return (
    <div className="cal">
      <div className="cal__topo">
        <button type="button" className="cal__nav" onClick={() => mudarMes(-1)} aria-label="Mês anterior">
          <Seta direcao="esquerda" />
        </button>
        <h3 className="cal__mes" id={`${uid}-mes`} aria-live="polite">{tituloMes(vis.ano, vis.mes)}</h3>
        <button type="button" className="cal__nav" onClick={() => mudarMes(1)} aria-label="Próximo mês">
          <Seta direcao="direita" />
        </button>
      </div>

      <table className="cal__tabela" aria-labelledby={`${uid}-mes`}>
        <thead>
          <tr>
            {diasSemana.map((d) => (
              <th key={d.curto} scope="col"><abbr title={d.longo}>{d.curto}</abbr></th>
            ))}
          </tr>
        </thead>
        <tbody onKeyDown={aoTeclar}>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((iso, j) => {
                if (!iso) return <td key={j} />
                const tem = datasComRegistro.has(iso)
                const classes = ['cal__dia', iso === hoje ? 'cal__dia--hoje' : '', tem ? 'cal__dia--registro' : ''].join(' ').trim()
                return (
                  <td key={j}>
                    <button
                      type="button"
                      className={classes}
                      data-iso={iso}
                      tabIndex={iso === focoNoMes ? 0 : -1}
                      aria-pressed={iso === selecionada}
                      aria-current={iso === hoje ? 'date' : undefined}
                      aria-label={`${dataLonga(iso)}${tem ? ', com registro' : ''}`}
                      onFocus={() => setFoco(iso)}
                      onClick={() => onSelecionar(iso)}
                    >
                      <span aria-hidden="true">{Number(iso.slice(8))}</span>
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cal__rodape">
        <button type="button" className="botao botao--pequeno botao--secundario" onClick={() => onSelecionar(hoje)}>Ir para hoje</button>
        <span className="cal__legenda"><span className="cal__marca" aria-hidden="true" /> Dia com registro</span>
      </div>
    </div>
  )
}

function Seta({ direcao }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}
