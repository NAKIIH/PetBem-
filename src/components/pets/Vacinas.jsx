import { useId, useState } from 'react'
import ConfirmDialog from '../ConfirmDialog.jsx'
import { novoId } from '../../storage/ids.js'
import { formatarData } from '../../data/idade.js'

// Registro livre de vacinas feito pelo tutor. O PetBem não sugere vacinas, doses nem calendário.
const formVazio = { nome: '', data: '', observacao: '' }

export default function Vacinas({ pet, onMudar }) {
  const uid = useId()
  const [editando, setEditando] = useState(null) // null | 'nova' | id da vacina
  const [form, setForm] = useState(formVazio)
  const [erro, setErro] = useState('')
  const [excluindo, setExcluindo] = useState(null)

  const ordenadas = [...pet.vacinas].sort((a, b) => (b.data || '').localeCompare(a.data || ''))

  const abrir = (vacina) => {
    setErro('')
    setForm(vacina ? { nome: vacina.nome, data: vacina.data, observacao: vacina.observacao } : formVazio)
    setEditando(vacina ? vacina.id : 'nova')
  }
  const fechar = () => { setEditando(null); setErro('') }

  const salvar = (e) => {
    e.preventDefault()
    const nome = form.nome.trim()
    if (!nome) {
      setErro('Informe o nome da vacina.')
      document.getElementById(`${uid}-nome`)?.focus()
      return
    }
    const dados = { nome, data: form.data, observacao: form.observacao.trim() }
    const vacinas = editando === 'nova'
      ? [...pet.vacinas, { id: novoId(), ...dados }]
      : pet.vacinas.map((v) => (v.id === editando ? { ...v, ...dados } : v))
    onMudar(vacinas)
    fechar()
  }

  const confirmarExclusao = () => {
    onMudar(pet.vacinas.filter((v) => v.id !== excluindo.id))
    setExcluindo(null)
  }

  return (
    <div className="vacinas">
      <p className="nota">
        Este é um registro feito por você. O PetBem não sugere vacinas nem calendário: siga a orientação do
        médico-veterinário do {pet.nome}, que considera espécie, idade e histórico.
      </p>

      {ordenadas.length === 0 && editando !== 'nova' && <p className="texto-editavel__vazio">Nenhuma vacina registrada ainda.</p>}

      <ul className="vacinas__lista">
        {ordenadas.map((v) =>
          editando === v.id ? (
            <li key={v.id} className="vacinas__item">{renderForm()}</li>
          ) : (
            <li key={v.id} className="vacinas__item">
              <div>
                <strong>{v.nome}</strong>
                {v.data && <span className="vacinas__data"> · {formatarData(v.data)}</span>}
                {v.observacao && <p className="vacinas__obs">{v.observacao}</p>}
              </div>
              <div className="acoes acoes--pequeno">
                <button type="button" className="botao botao--pequeno botao--secundario" onClick={() => abrir(v)}>
                  Editar<span className="sr-only"> {v.nome}</span>
                </button>
                <button type="button" className="botao botao--pequeno botao--secundario" onClick={() => setExcluindo(v)}>
                  Excluir<span className="sr-only"> {v.nome}</span>
                </button>
              </div>
            </li>
          ),
        )}
      </ul>

      {editando === 'nova' ? <div className="vacinas__item">{renderForm()}</div> : (
        editando === null && <button type="button" className="botao" onClick={() => abrir(null)}>Registrar vacina</button>
      )}

      <ConfirmDialog
        aberto={Boolean(excluindo)}
        titulo="Excluir este registro de vacina?"
        confirmarRotulo="Excluir registro"
        perigo
        onConfirmar={confirmarExclusao}
        onCancelar={() => setExcluindo(null)}
      >
        <p>O registro de <strong>{excluindo?.nome}</strong> será removido da ficha de {pet.nome}.</p>
      </ConfirmDialog>
    </div>
  )

  function renderForm() {
    return (
      <form onSubmit={salvar} className="vacinas__form" noValidate>
        <div className="campo">
          <label htmlFor={`${uid}-nome`} className="campo__rotulo">Nome da vacina <span className="campo__obrig">(obrigatório)</span></label>
          <input
            id={`${uid}-nome`}
            className="campo__controle"
            value={form.nome}
            autoFocus
            maxLength={80}
            aria-invalid={erro ? 'true' : undefined}
            aria-describedby={erro ? `${uid}-erro` : undefined}
            onChange={(e) => setForm({ ...form, nome: e.target.value })}
          />
          {erro && <p id={`${uid}-erro`} className="campo__erro" role="alert">{erro}</p>}
        </div>
        <div className="campo">
          <label htmlFor={`${uid}-data`} className="campo__rotulo">Data (opcional)</label>
          <input id={`${uid}-data`} type="date" className="campo__controle" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
        </div>
        <div className="campo">
          <label htmlFor={`${uid}-obs`} className="campo__rotulo">Observação (opcional)</label>
          <textarea id={`${uid}-obs`} className="campo__controle" rows={3} maxLength={300} value={form.observacao} onChange={(e) => setForm({ ...form, observacao: e.target.value })} />
        </div>
        <div className="acoes">
          <button type="submit" className="botao">Salvar vacina</button>
          <button type="button" className="botao botao--secundario" onClick={fechar}>Cancelar</button>
        </div>
      </form>
    )
  }
}
