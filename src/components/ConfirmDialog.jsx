import { useEffect, useId, useRef } from 'react'

// Diálogo de confirmação usando <dialog> nativo (foco preso, Esc fecha, foco volta ao botão de origem).
// O botão "Cancelar" vem primeiro para receber o foco inicial: a ação segura é a padrão.
export default function ConfirmDialog({ aberto, titulo, children, confirmarRotulo = 'Confirmar', perigo = false, ocupado = false, onConfirmar, onCancelar }) {
  const ref = useRef(null)
  const tituloId = useId()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  return (
    <dialog
      ref={ref}
      className="dialogo"
      aria-labelledby={tituloId}
      onCancel={(e) => { e.preventDefault(); if (!ocupado) onCancelar() }}
    >
      <h2 id={tituloId} className="dialogo__titulo">{titulo}</h2>
      <div className="dialogo__corpo">{children}</div>
      <div className="dialogo__acoes">
        <button type="button" className="botao botao--secundario" onClick={onCancelar} disabled={ocupado}>Cancelar</button>
        <button type="button" className={`botao ${perigo ? 'botao--perigo' : ''}`} onClick={onConfirmar} disabled={ocupado}>
          {ocupado ? 'Aguarde…' : confirmarRotulo}
        </button>
      </div>
    </dialog>
  )
}
