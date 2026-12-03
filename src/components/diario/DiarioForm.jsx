import { useEffect, useId, useMemo, useRef, useState } from 'react'
import Etiquetas, { juntarEtiquetas } from './Etiquetas.jsx'
import { dataLonga } from '../../data/datas.js'
import { hojeIso } from '../../data/idade.js'

const campos = [
  ['alimentacao', 'Alimentação', 'Como foi a alimentação? O que comeu, quanto, mudanças.'],
  ['sono', 'Sono', 'Como foi o descanso? Horários, onde dormiu, o que você notou.'],
  ['atividades', 'Atividades', 'Passeios, brincadeiras, treinos, visitas.'],
  ['estresse', 'Situações de estresse', 'Algo que pareceu incomodar? O que aconteceu antes e depois.'],
  ['observacoes', 'Observações livres', 'Qualquer outra coisa que queira lembrar.'],
]

// Formulário do dia. Todas as categorias são opcionais, mas é preciso preencher ao menos uma.
export default function DiarioForm({ pet, registro, dataInicial, registrosDoPet, onSalvar, onCancelar, onAbrirExistente }) {
  const uid = useId()
  const tituloRef = useRef(null)
  const hoje = hojeIso()
  const [v, setV] = useState(() => ({
    data: registro?.data ?? dataInicial,
    alimentacao: registro?.alimentacao ?? '',
    sono: registro?.sono ?? '',
    atividades: registro?.atividades ?? '',
    estresse: registro?.estresse ?? '',
    observacoes: registro?.observacoes ?? '',
  }))
  const [etiquetas, setEtiquetas] = useState(registro?.comportamentos ?? [])
  const [textoEtiqueta, setTextoEtiqueta] = useState('')
  const [erroData, setErroData] = useState('')
  const [erroVazio, setErroVazio] = useState('')
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => { tituloRef.current?.focus() }, [])

  const sugestoes = useMemo(() => {
    const contagem = new Map()
    registrosDoPet.forEach((r) => r.comportamentos.forEach((c) => contagem.set(c, (contagem.get(c) ?? 0) + 1)))
    return [...contagem.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c).slice(0, 20)
  }, [registrosDoPet])

  const existente = registrosDoPet.find((r) => r.data === v.data && r.id !== registro?.id)
  const id = (c) => `${uid}-${c}`
  const set = (campo, valor) => setV((a) => ({ ...a, [campo]: valor }))

  const enviar = async (ev) => {
    ev.preventDefault()
    setErroGeral('')
    const comportamentos = juntarEtiquetas(etiquetas, textoEtiqueta)
    const preenchido = comportamentos.length > 0 || campos.some(([c]) => v[c].trim())

    let eData = ''
    if (!v.data || Number.isNaN(Date.parse(v.data))) eData = 'Escolha a data do registro.'
    else if (v.data > hoje) eData = 'A data não pode ser no futuro.'
    else if (existente) eData = `Já existe um registro de ${dataLonga(v.data)} para ${pet.nome}.`
    setErroData(eData)
    setErroVazio(preenchido ? '' : 'Preencha pelo menos uma categoria para salvar o registro.')

    if (eData) return document.getElementById(id('data'))?.focus()
    if (!preenchido) return document.getElementById(id('comportamentos'))?.focus()

    setEnviando(true)
    const r = await onSalvar({ id: registro?.id, data: v.data, comportamentos, ...Object.fromEntries(campos.map(([c]) => [c, v[c]])) })
    if (!r.ok) {
      setEnviando(false)
      if (r.motivo === 'duplicado') setErroData(`Já existe um registro de ${dataLonga(v.data)} para ${pet.nome}.`)
      else setErroGeral('Não foi possível salvar. O armazenamento do navegador pode estar cheio ou bloqueado.')
    }
  }

  return (
    <form className="form-pet form-diario" onSubmit={enviar} noValidate aria-labelledby={id('titulo')}>
      <h2 id={id('titulo')} ref={tituloRef} tabIndex={-1}>{registro ? 'Editar registro' : 'Novo registro'} de {pet.nome}</h2>
      <p className="campo__dica">Preencha só o que quiser, mas ao menos uma categoria. O PetBem guarda o que você escreve e não interpreta nem diagnostica.</p>

      {erroGeral && <p className="aviso aviso--erro" role="alert">{erroGeral}</p>}
      {erroVazio && <p className="aviso aviso--erro" role="alert">{erroVazio}</p>}

      <div className="campo">
        <label htmlFor={id('data')} className="campo__rotulo">Data <span className="campo__obrig">(obrigatório)</span></label>
        <input
          id={id('data')}
          type="date"
          max={hoje}
          className="campo__controle campo__controle--curto"
          value={v.data}
          onChange={(e) => { set('data', e.target.value); setErroData('') }}
          aria-invalid={erroData || existente ? 'true' : undefined}
          aria-describedby={erroData || existente ? id('data-erro') : undefined}
        />
        {(erroData || existente) && (
          <p id={id('data-erro')} className="campo__erro" role="alert">
            {erroData || `Já existe um registro de ${dataLonga(v.data)} para ${pet.nome}.`}
          </p>
        )}
        {existente && (
          <button type="button" className="botao botao--pequeno botao--secundario" onClick={() => onAbrirExistente(existente)}>
            Abrir o registro deste dia
          </button>
        )}
      </div>

      <Etiquetas
        id={id('comportamentos')}
        rotulo="Comportamentos observados"
        dica="Escreva com suas palavras (ex.: brincou, ficou quieto) e tecle Enter para adicionar."
        valor={etiquetas}
        texto={textoEtiqueta}
        onTexto={setTextoEtiqueta}
        onChange={setEtiquetas}
        sugestoes={sugestoes}
      />

      {campos.map(([c, rotulo, dica]) => (
        <div className="campo" key={c}>
          <label htmlFor={id(c)} className="campo__rotulo">{rotulo}</label>
          <p id={`${id(c)}-dica`} className="campo__dica">{dica}</p>
          <textarea
            id={id(c)}
            className="campo__controle"
            rows={c === 'observacoes' ? 4 : 3}
            maxLength={c === 'observacoes' ? 2000 : 1000}
            value={v[c]}
            aria-describedby={`${id(c)}-dica`}
            onChange={(e) => set(c, e.target.value)}
          />
        </div>
      ))}

      <div className="acoes">
        <button type="submit" className="botao" disabled={enviando}>{enviando ? 'Salvando…' : 'Salvar registro'}</button>
        <button type="button" className="botao botao--secundario" onClick={onCancelar} disabled={enviando}>Cancelar</button>
      </div>
    </form>
  )
}
