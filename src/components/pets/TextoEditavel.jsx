import { useEffect, useId, useRef, useState } from 'react'

// Bloco de texto livre com edição no próprio lugar (comportamento, observações).
export default function TextoEditavel({ titulo, valor, dica, vazio, max = 1000, onSalvar }) {
  const uid = useId()
  const [editando, setEditando] = useState(false)
  const [rascunho, setRascunho] = useState(valor)
  const botaoRef = useRef(null)
  const primeira = useRef(true)

  // Ao fechar a edição, devolve o foco ao botão de editar.
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return }
    if (!editando) botaoRef.current?.focus()
  }, [editando])

  const abrir = () => { setRascunho(valor); setEditando(true) }
  const salvar = (e) => {
    e.preventDefault()
    onSalvar(rascunho.trim())
    setEditando(false)
  }

  return (
    <section className="texto-editavel" aria-labelledby={`${uid}-t`}>
      <div className="texto-editavel__topo">
        <h3 id={`${uid}-t`}>{titulo}</h3>
        {!editando && (
          <button type="button" ref={botaoRef} className="botao botao--pequeno botao--secundario" onClick={abrir}>
            {valor ? 'Editar' : 'Adicionar'}<span className="sr-only"> {titulo}</span>
          </button>
        )}
      </div>
      {editando ? (
        <form onSubmit={salvar} className="texto-editavel__form">
          <label htmlFor={`${uid}-c`} className="sr-only">{titulo}</label>
          {dica && <p id={`${uid}-d`} className="campo__dica">{dica}</p>}
          <textarea
            id={`${uid}-c`}
            className="campo__controle"
            rows={5}
            maxLength={max}
            value={rascunho}
            aria-describedby={dica ? `${uid}-d` : undefined}
            onChange={(e) => setRascunho(e.target.value)}
            autoFocus
          />
          <div className="acoes">
            <button type="submit" className="botao">Salvar</button>
            <button type="button" className="botao botao--secundario" onClick={() => setEditando(false)}>Cancelar</button>
          </div>
        </form>
      ) : valor ? (
        <p className="texto-editavel__texto">{valor}</p>
      ) : (
        <p className="texto-editavel__vazio">{vazio}</p>
      )}
    </section>
  )
}
