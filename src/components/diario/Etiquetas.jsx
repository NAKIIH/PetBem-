import { useRef } from 'react'
import { MAX_ETIQUETA, MAX_ETIQUETAS, normalizarEtiquetas } from '../../storage/diarioStore.js'

// Junta o texto ainda digitado (e não confirmado) à lista de etiquetas.
export const juntarEtiquetas = (lista, texto) => normalizarEtiquetas([...lista, texto])

// Campo de etiquetas livres: o tutor digita o que observou. As sugestões vêm só dos registros anteriores dele.
export default function Etiquetas({ id, rotulo, dica, valor, texto, onTexto, onChange, sugestoes = [] }) {
  const inputRef = useRef(null)
  const cheio = valor.length >= MAX_ETIQUETAS

  const adicionar = () => {
    if (!texto.trim()) return
    onChange(juntarEtiquetas(valor, texto))
    onTexto('')
  }
  const aoTeclar = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      adicionar()
    }
  }
  const remover = (t) => {
    onChange(valor.filter((v) => v !== t))
    inputRef.current?.focus()
  }

  return (
    <div className="campo">
      <label htmlFor={id} className="campo__rotulo">{rotulo}</label>
      <p id={`${id}-dica`} className="campo__dica">{dica}</p>
      <div className="etiquetas__entrada">
        <input
          ref={inputRef}
          id={id}
          className="campo__controle"
          value={texto}
          maxLength={MAX_ETIQUETA}
          list={`${id}-sugestoes`}
          disabled={cheio}
          aria-describedby={`${id}-dica`}
          autoComplete="off"
          onChange={(e) => onTexto(e.target.value)}
          onKeyDown={aoTeclar}
        />
        <button type="button" className="botao botao--secundario botao--pequeno" onClick={adicionar} disabled={cheio || !texto.trim()}>Adicionar</button>
      </div>
      {cheio && <p className="campo__dica">Limite de {MAX_ETIQUETAS} etiquetas por registro.</p>}
      <datalist id={`${id}-sugestoes`}>
        {sugestoes.filter((s) => !valor.some((v) => v.toLowerCase() === s.toLowerCase())).map((s) => <option key={s} value={s} />)}
      </datalist>
      {valor.length > 0 && (
        <ul className="chips chips--removiveis" aria-label="Comportamentos adicionados">
          {valor.map((t) => (
            <li key={t}>
              <span>{t}</span>
              <button type="button" className="chips__remover" onClick={() => remover(t)} aria-label={`Remover ${t}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
