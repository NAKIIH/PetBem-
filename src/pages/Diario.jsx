import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DiarioVazio from '../components/illustrations/DiarioVazio.jsx'
import PetAvatar from '../components/pets/PetAvatar.jsx'
import Calendario from '../components/diario/Calendario.jsx'
import RegistroCard from '../components/diario/RegistroCard.jsx'
import DiarioForm from '../components/diario/DiarioForm.jsx'
import { usePets } from '../context/PetsContext.jsx'
import { useDiario } from '../context/DiarioContext.jsx'
import { dataLonga } from '../data/datas.js'
import { hojeIso } from '../data/idade.js'
import './Diario.css'

const textosAviso = {
  indisponivel: 'Este navegador não está permitindo salvar dados (modo privado ou armazenamento bloqueado). Os registros serão perdidos ao fechar a página.',
  corrompido: 'Não foi possível ler os registros salvos neste navegador. Uma cópia do conteúdo original foi guardada à parte e você pode começar novos registros.',
  parcial: 'Alguns registros salvos estavam incompletos e foram ignorados.',
}
const PASSO = 8

export default function Diario() {
  const { pets, activePet, definirAtivo } = usePets()
  const { registros, aviso, fecharAviso, erroGravacao, salvarRegistro, excluirRegistro } = useDiario()
  const hoje = hojeIso()
  const [modo, setModo] = useState('ver') // 'ver' | 'form'
  const [alvo, setAlvo] = useState({ id: null, data: hoje })
  const [selecionada, setSelecionada] = useState(hoje)
  const [excluindo, setExcluindo] = useState(null)
  const [mensagem, setMensagem] = useState('')
  const [foco, setFoco] = useState(0)
  const [limite, setLimite] = useState(PASSO)

  const doPet = useMemo(
    () => (activePet ? registros.filter((r) => r.petId === activePet.id).sort((a, b) => b.data.localeCompare(a.data)) : []),
    [registros, activePet],
  )
  const porData = useMemo(() => new Map(doPet.map((r) => [r.data, r])), [doPet])
  const datasComRegistro = useMemo(() => new Set(porData.keys()), [porData])
  const registroDoDia = porData.get(selecionada)

  // Depois de salvar, excluir ou abrir pelo histórico, leva o foco ao título do dia.
  useEffect(() => {
    if (foco > 0) (document.getElementById('dia-titulo') ?? document.getElementById('vazio-titulo'))?.focus()
  }, [foco])

  const abrirForm = (id, data) => { setMensagem(''); setAlvo({ id, data }); setModo('form') }
  const novoRegistro = () => abrirForm(null, selecionada <= hoje && !porData.has(selecionada) ? selecionada : hoje)
  const editar = (r) => abrirForm(r.id, r.data)
  const voltar = () => { setModo('ver'); setFoco((f) => f + 1) }

  const salvar = async (dados) => {
    const novo = !dados.id
    const r = salvarRegistro({ ...dados, petId: activePet.id })
    if (r.ok) {
      setSelecionada(r.registro.data)
      setMensagem(novo ? `Registro de ${dataLonga(r.registro.data)} salvo.` : `Registro de ${dataLonga(r.registro.data)} atualizado.`)
      voltar()
    }
    return r
  }

  const confirmarExclusao = () => {
    const data = dataLonga(excluindo.data)
    excluirRegistro(excluindo.id)
    setExcluindo(null)
    setMensagem(`Registro de ${data} excluído.`)
    setFoco((f) => f + 1)
  }

  const verNoCalendario = (r) => { setSelecionada(r.data); setFoco((f) => f + 1) }

  const alertas = (
    <>
      {aviso && (
        <div className="aviso aviso--erro" role="alert">
          <p>{textosAviso[aviso]}</p>
          <button type="button" className="botao botao--pequeno botao--secundario" onClick={fecharAviso}>Entendi</button>
        </div>
      )}
      {erroGravacao && (
        <p className="aviso aviso--erro" role="alert">
          Não foi possível salvar a última alteração. O armazenamento do navegador pode estar cheio ou bloqueado.
        </p>
      )}
      <p className="sr-only" role="status">{mensagem}</p>
      {mensagem && <p className="aviso aviso--ok" aria-hidden="true">{mensagem}</p>}
    </>
  )

  return (
    <PageLayout
      rotulo="Ferramenta"
      titulo="Diário de comportamento"
      descricao="Registros por animal e data, com calendário e histórico."
      tom="#F8E7BC"
    >
      {alertas}

      {!activePet ? (
        <section className="vazio" aria-labelledby="vazio-titulo">
          <DiarioVazio />
          <h2 id="vazio-titulo" tabIndex={-1}>Primeiro, conte quem é o seu pet</h2>
          <p>O Diário guarda os registros de um animal por vez. Cadastre um animal no Meu Pet para começar a registrar o dia a dia.</p>
          <Link className="botao" to="/meu-pet">Ir para Meu Pet</Link>
        </section>
      ) : modo === 'form' ? (
        <DiarioForm
          key={`${alvo.id ?? 'novo'}-${alvo.data}`}
          pet={activePet}
          registro={alvo.id ? doPet.find((r) => r.id === alvo.id) : null}
          dataInicial={alvo.data}
          registrosDoPet={doPet}
          onSalvar={salvar}
          onCancelar={voltar}
          onAbrirExistente={editar}
        />
      ) : (
        <>
          <div className="diario__animal">
            <PetAvatar pet={activePet} className="pet-avatar--pequeno" />
            {pets.length > 1 ? (
              <div className="diario__animal-campo">
                <label htmlFor="diario-animal" className="campo__rotulo campo__rotulo--leve">Registrando o dia a dia de</label>
                <select
                  id="diario-animal"
                  className="campo__controle"
                  value={activePet.id}
                  onChange={(e) => { definirAtivo(e.target.value); setMensagem('') }}
                >
                  {pets.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
                </select>
              </div>
            ) : (
              <p className="diario__animal-nome">Registrando o dia a dia de <strong>{activePet.nome}</strong></p>
            )}
            <button type="button" className="botao diario__novo" onClick={novoRegistro}>Novo registro</button>
          </div>

          <div className="diario__grade">
            <section className="diario__calendario" aria-labelledby="cal-titulo">
              <h2 id="cal-titulo" className="sr-only">Calendário</h2>
              <Calendario selecionada={selecionada} hoje={hoje} datasComRegistro={datasComRegistro} onSelecionar={setSelecionada} />
            </section>

            <section className="dia" aria-labelledby="dia-titulo">
              <h2 id="dia-titulo" tabIndex={-1}>{dataLonga(selecionada)}</h2>
              {registroDoDia ? (
                <RegistroCard registro={registroDoDia} onEditar={() => editar(registroDoDia)} onExcluir={() => setExcluindo(registroDoDia)} />
              ) : selecionada > hoje ? (
                <p className="texto-editavel__vazio">Esta data ainda não chegou.</p>
              ) : (
                <>
                  <p className="texto-editavel__vazio">Nenhum registro neste dia para {activePet.nome}.</p>
                  <button type="button" className="botao botao--secundario" onClick={() => abrirForm(null, selecionada)}>Registrar este dia</button>
                </>
              )}
            </section>
          </div>

          <section className="historico" aria-labelledby="hist-titulo">
            <h2 id="hist-titulo">Histórico de {activePet.nome}</h2>
            {doPet.length === 0 ? (
              <div className="vazio vazio--compacto">
                <DiarioVazio />
                <p>Ainda não há registros. Use “Novo registro” para anotar o primeiro dia.</p>
              </div>
            ) : (
              <>
                <ul className="historico__lista">
                  {doPet.slice(0, limite).map((r) => (
                    <li key={r.id}>
                      <RegistroCard
                        registro={r}
                        mostrarData
                        onAbrir={() => verNoCalendario(r)}
                        onEditar={() => editar(r)}
                        onExcluir={() => setExcluindo(r)}
                      />
                    </li>
                  ))}
                </ul>
                {doPet.length > limite && (
                  <button type="button" className="botao botao--secundario" onClick={() => setLimite((l) => l + PASSO)}>
                    Mostrar mais ({doPet.length - limite} restantes)
                  </button>
                )}
              </>
            )}
          </section>
        </>
      )}

      <p className="aviso-local">
        Os registros ficam salvos apenas neste navegador e não sincronizam entre dispositivos. Limpar os dados do
        navegador pode apagá-los. O Diário não faz diagnósticos: em caso de dúvida sobre a saúde do seu pet, consulte um
        médico-veterinário. Para guardar uma cópia dos registros, use o backup no <Link to="/meu-pet">Meu Pet</Link>.
      </p>

      <ConfirmDialog
        aberto={Boolean(excluindo)}
        titulo="Excluir este registro?"
        confirmarRotulo="Excluir registro"
        perigo
        onConfirmar={confirmarExclusao}
        onCancelar={() => setExcluindo(null)}
      >
        <p>
          O registro de <strong>{excluindo ? dataLonga(excluindo.data) : ''}</strong> de {activePet?.nome} será removido.
          A ação não pode ser desfeita.
        </p>
      </ConfirmDialog>
    </PageLayout>
  )
}
