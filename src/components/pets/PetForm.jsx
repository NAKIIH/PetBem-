import { useEffect, useId, useRef, useState } from 'react'
import { especies, sexos, unidadesPeso, obterEspecie } from '../../data/especies.js'
import { calcularIdade, hojeIso } from '../../data/idade.js'
import { prepararFoto } from '../../storage/fotoStore.js'
import usePetFoto from '../../context/usePetFoto.js'
import { Pata } from './PetAvatar.jsx'

function valoresIniciais(pet) {
  let anos = ''
  let meses = ''
  if (pet && !pet.nascimento) {
    const idade = calcularIdade(pet)
    if (idade) { anos = String(Math.floor(idade.totalMeses / 12)); meses = String(idade.totalMeses % 12) }
  }
  return {
    nome: pet?.nome ?? '',
    especie: pet?.especie ?? '',
    raca: pet?.raca ?? '',
    nascimento: pet?.nascimento ?? '',
    idadeAnos: anos,
    idadeMeses: meses,
    pesoValor: pet?.peso?.valor != null ? String(pet.peso.valor).replace('.', ',') : '',
    pesoUnidade: pet?.peso?.unidade ?? 'kg',
    sexo: pet?.sexo ?? 'nao-informado',
  }
}

const inteiro = (s) => (/^\d+$/.test(s.trim()) ? Number(s.trim()) : NaN)

// Formulário de cadastro/edição. Só espécie e nome são obrigatórios; o resto se adapta à espécie.
export default function PetForm({ pet, onSalvar, onCancelar }) {
  const uid = useId()
  const tituloRef = useRef(null)
  const [v, setV] = useState(() => valoresIniciais(pet))
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [erroGeral, setErroGeral] = useState('')
  const [fotoNova, setFotoNova] = useState(null) // { blob, url }
  const [removerFoto, setRemoverFoto] = useState(false)
  const [erroFoto, setErroFoto] = useState('')
  const fotoAtual = usePetFoto(pet)
  const especie = obterEspecie(v.especie)
  const fotoVisivel = fotoNova?.url ?? (removerFoto ? null : fotoAtual)

  useEffect(() => { tituloRef.current?.focus() }, [])
  useEffect(() => () => { if (fotoNova) URL.revokeObjectURL(fotoNova.url) }, [fotoNova])

  const set = (campo, valor) => setV((atual) => ({ ...atual, [campo]: valor }))
  const id = (c) => `${uid}-${c}`
  const campo = (c, dica) => ({
    id: id(c),
    value: v[c],
    onChange: (e) => set(c, e.target.value),
    'aria-invalid': erros[c] ? 'true' : undefined,
    'aria-describedby': [dica && `${id(c)}-dica`, erros[c] && `${id(c)}-erro`].filter(Boolean).join(' ') || undefined,
  })

  const trocarEspecie = (e) => {
    const nova = obterEspecie(e.target.value)
    setV((atual) => ({ ...atual, especie: e.target.value, pesoUnidade: atual.pesoValor || !nova ? atual.pesoUnidade : nova.pesoPadrao }))
  }

  const escolherFoto = async (e) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    if (!arquivo) return
    setErroFoto('')
    try {
      const blob = await prepararFoto(arquivo)
      setFotoNova({ blob, url: URL.createObjectURL(blob) })
      setRemoverFoto(false)
    } catch (err) {
      setErroFoto(err.message || 'Não foi possível usar esta imagem.')
    }
  }

  function validar() {
    const e = {}
    if (!v.nome.trim()) e.nome = 'Informe o nome do seu pet.'
    if (!v.especie) e.especie = 'Escolha a espécie.'
    if (v.nascimento) {
      if (Number.isNaN(Date.parse(v.nascimento)) || v.nascimento > hojeIso()) e.nascimento = 'A data de nascimento não pode ser no futuro.'
    } else {
      if (v.idadeAnos.trim() && !(inteiro(v.idadeAnos) <= 60)) e.idadeAnos = 'Use um número inteiro de anos, de 0 a 60.'
      if (v.idadeMeses.trim() && !(inteiro(v.idadeMeses) <= 11)) e.idadeMeses = 'Use um número inteiro de meses, de 0 a 11.'
    }
    if (v.pesoValor.trim()) {
      const n = Number(v.pesoValor.replace(',', '.'))
      if (!Number.isFinite(n) || n <= 0 || n > 9999) e.pesoValor = 'Informe um peso maior que zero, como 4,5.'
    }
    return e
  }

  const enviar = async (ev) => {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    setErroGeral('')
    const primeiro = Object.keys(e)[0]
    if (primeiro) {
      document.getElementById(id(primeiro))?.focus()
      return
    }
    const aproximada = !v.nascimento && (v.idadeAnos.trim() || v.idadeMeses.trim())
    const dados = {
      id: pet?.id,
      nome: v.nome.trim(),
      especie: v.especie,
      raca: v.raca.trim(),
      nascimento: v.nascimento,
      idadeAnos: aproximada && v.idadeAnos.trim() ? inteiro(v.idadeAnos) : null,
      idadeMeses: aproximada && v.idadeMeses.trim() ? inteiro(v.idadeMeses) : null,
      idadeInformadaEm: aproximada ? hojeIso() : '',
      peso: { valor: v.pesoValor.trim() ? Number(v.pesoValor.replace(',', '.')) : null, unidade: v.pesoUnidade },
      sexo: v.sexo,
    }
    setEnviando(true)
    const foto = fotoNova ? fotoNova.blob : removerFoto ? null : undefined
    const resultado = await onSalvar(dados, foto)
    if (!resultado.ok) {
      setEnviando(false)
      setErroGeral('Não foi possível salvar. O armazenamento do navegador pode estar cheio ou bloqueado.')
    }
  }

  return (
    <form className="form-pet" onSubmit={enviar} noValidate aria-labelledby={id('titulo')}>
      <h2 id={id('titulo')} ref={tituloRef} tabIndex={-1}>{pet ? `Editar ${pet.nome}` : 'Cadastrar um pet'}</h2>
      <p className="campo__dica">Só nome e espécie são obrigatórios. Preencha o restante se quiser.</p>

      {erroGeral && <p className="aviso aviso--erro" role="alert">{erroGeral}</p>}

      <fieldset className="campo-grupo">
        <legend className="campo__rotulo">Foto (opcional)</legend>
        <div className="foto-campo">
          <span className="pet-avatar pet-avatar--grande" aria-hidden="true">
            {fotoVisivel ? <img src={fotoVisivel} alt="" className="pet-avatar__img" /> : <Pata />}
          </span>
          <div className="foto-campo__acoes">
            <label className="botao botao--secundario botao--pequeno foto-campo__arquivo">
              {fotoVisivel ? 'Trocar foto' : 'Escolher foto'}
              <input type="file" accept="image/*" onChange={escolherFoto} className="foto-campo__input" />
            </label>
            {fotoVisivel && (
              <button type="button" className="botao botao--secundario botao--pequeno" onClick={() => { setFotoNova(null); setRemoverFoto(true) }}>
                Remover foto
              </button>
            )}
          </div>
        </div>
        <p className="campo__dica">A foto é reduzida e guardada só neste navegador.</p>
        {erroFoto && <p className="campo__erro" role="alert">{erroFoto}</p>}
      </fieldset>

      <div className="campo">
        <label htmlFor={id('nome')} className="campo__rotulo">Nome <span className="campo__obrig">(obrigatório)</span></label>
        <input {...campo('nome')} className="campo__controle" maxLength={40} autoComplete="off" />
        {erros.nome && <p id={`${id('nome')}-erro`} className="campo__erro" role="alert">{erros.nome}</p>}
      </div>

      <div className="campo">
        <label htmlFor={id('especie')} className="campo__rotulo">Espécie <span className="campo__obrig">(obrigatório)</span></label>
        <select {...campo('especie')} onChange={trocarEspecie} className="campo__controle">
          <option value="">Selecione…</option>
          {especies.map((e) => <option key={e.id} value={e.id}>{e.rotulo}</option>)}
        </select>
        {erros.especie && <p id={`${id('especie')}-erro`} className="campo__erro" role="alert">{erros.especie}</p>}
      </div>

      {especie && (
        <div className="campo">
          <label htmlFor={id('raca')} className="campo__rotulo">{especie.raca.rotulo} (opcional)</label>
          <p id={`${id('raca')}-dica`} className="campo__dica">{especie.raca.dica}</p>
          <input {...campo('raca', true)} className="campo__controle" maxLength={60} autoComplete="off" />
        </div>
      )}

      <fieldset className="campo-grupo">
        <legend className="campo__rotulo">Idade (opcional)</legend>
        <p className="campo__dica">Informe a data de nascimento ou, se não souber, uma idade aproximada.</p>
        <div className="campo">
          <label htmlFor={id('nascimento')} className="campo__rotulo campo__rotulo--leve">Data de nascimento</label>
          <input {...campo('nascimento')} type="date" max={hojeIso()} className="campo__controle campo__controle--curto" />
          {erros.nascimento && <p id={`${id('nascimento')}-erro`} className="campo__erro" role="alert">{erros.nascimento}</p>}
        </div>
        <div className="campo-linha">
          <div className="campo">
            <label htmlFor={id('idadeAnos')} className="campo__rotulo campo__rotulo--leve">Idade aproximada: anos</label>
            <input {...campo('idadeAnos')} inputMode="numeric" disabled={Boolean(v.nascimento)} className="campo__controle campo__controle--curto" />
            {erros.idadeAnos && <p id={`${id('idadeAnos')}-erro`} className="campo__erro" role="alert">{erros.idadeAnos}</p>}
          </div>
          <div className="campo">
            <label htmlFor={id('idadeMeses')} className="campo__rotulo campo__rotulo--leve">meses</label>
            <input {...campo('idadeMeses')} inputMode="numeric" disabled={Boolean(v.nascimento)} className="campo__controle campo__controle--curto" />
            {erros.idadeMeses && <p id={`${id('idadeMeses')}-erro`} className="campo__erro" role="alert">{erros.idadeMeses}</p>}
          </div>
        </div>
      </fieldset>

      <div className="campo-linha">
        <div className="campo">
          <label htmlFor={id('pesoValor')} className="campo__rotulo">Peso (opcional)</label>
          <input {...campo('pesoValor')} inputMode="decimal" className="campo__controle campo__controle--curto" />
          {erros.pesoValor && <p id={`${id('pesoValor')}-erro`} className="campo__erro" role="alert">{erros.pesoValor}</p>}
        </div>
        <div className="campo">
          <label htmlFor={id('pesoUnidade')} className="campo__rotulo">Unidade</label>
          <select {...campo('pesoUnidade')} className="campo__controle campo__controle--curto">
            {unidadesPeso.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <fieldset className="campo-grupo">
        <legend className="campo__rotulo">Sexo (opcional)</legend>
        <div className="opcoes">
          {sexos.map((s) => (
            <label key={s.id} className="opcao">
              <input type="radio" name={id('sexo')} value={s.id} checked={v.sexo === s.id} onChange={() => set('sexo', s.id)} />
              <span>{s.rotulo}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="acoes">
        <button type="submit" className="botao" disabled={enviando}>{enviando ? 'Salvando…' : pet ? 'Salvar alterações' : 'Cadastrar pet'}</button>
        <button type="button" className="botao botao--secundario" onClick={onCancelar} disabled={enviando}>Cancelar</button>
      </div>
    </form>
  )
}
