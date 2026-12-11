import { useEffect, useState } from 'react'
import PageLayout from '../components/PageLayout.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import MeuPetVazio from '../components/illustrations/MeuPetVazio.jsx'
import PetSelector from '../components/pets/PetSelector.jsx'
import PetForm from '../components/pets/PetForm.jsx'
import PetFicha from '../components/pets/PetFicha.jsx'
import BackupPanel from '../components/backup/BackupPanel.jsx'
import { usePets } from '../context/PetsContext.jsx'
import './MeuPet.css'

const textosAviso = {
  indisponivel: 'Este navegador não está permitindo salvar dados (modo privado ou armazenamento bloqueado). O que você cadastrar será perdido ao fechar a página.',
  corrompido: 'Não foi possível ler os dados salvos neste navegador. Uma cópia do conteúdo original foi guardada à parte e você pode começar um novo cadastro.',
  parcial: 'Alguns cadastros salvos estavam incompletos e foram ignorados.',
}

export default function MeuPet() {
  const { pets, activePet, aviso, fecharAviso, erroGravacao, salvarPet, atualizarPet, definirAtivo, excluirPet } = usePets()
  const [modo, setModo] = useState('ver') // 'ver' | 'novo' | 'editar'
  const [confirmando, setConfirmando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [foco, setFoco] = useState(0)

  // Depois de salvar, cancelar ou trocar de animal, leva o foco ao título da ficha.
  useEffect(() => {
    if (foco > 0) (document.getElementById('ficha-titulo') ?? document.getElementById('vazio-titulo'))?.focus()
  }, [foco])

  const voltar = () => { setModo('ver'); setFoco((f) => f + 1) }

  const salvar = async (dados, foto) => {
    const novo = !dados.id
    const r = await salvarPet(dados, foto)
    if (r.ok) {
      setMensagem(
        (novo ? `${r.pet.nome} foi cadastrado e agora é o animal ativo.` : `Perfil de ${r.pet.nome} atualizado.`) +
          (r.fotoErro ? ' Não foi possível salvar a foto neste navegador.' : ''),
      )
      voltar()
    }
    return r
  }

  const selecionar = (id) => {
    definirAtivo(id)
    const pet = pets.find((p) => p.id === id)
    setMensagem(`${pet.nome} agora é o animal ativo.`)
  }

  const confirmarExclusao = async () => {
    const nome = activePet.nome
    setExcluindo(true)
    await excluirPet(activePet.id)
    setExcluindo(false)
    setConfirmando(false)
    setMensagem(`${nome} foi excluído, junto com os registros associados.`)
    setFoco((f) => f + 1)
  }

  return (
    <PageLayout
      rotulo="Ferramenta"
      titulo="Meu Pet"
      descricao="Cadastro, seleção e ficha dos seus animais."
      tom="#E4E9D2"
    >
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

      {modo !== 'ver' ? (
        <PetForm
          key={modo === 'editar' ? activePet.id : 'novo'}
          pet={modo === 'editar' ? activePet : null}
          onSalvar={salvar}
          onCancelar={voltar}
        />
      ) : pets.length === 0 ? (
        <section className="vazio" aria-labelledby="vazio-titulo">
          <MeuPetVazio />
          <h2 id="vazio-titulo" tabIndex={-1}>Vamos conhecer o seu pet?</h2>
          <p>Cadastre o primeiro animal para ver a ficha dele aqui. Você pode cadastrar quantos quiser e alternar entre eles.</p>
          <p>Já usa o PetBem em outro aparelho? Use “Importar backup”, mais abaixo.</p>
          <button type="button" className="botao" onClick={() => { setMensagem(''); setModo('novo') }}>Cadastrar meu primeiro pet</button>
        </section>
      ) : (
        <>
          <PetSelector pets={pets} activeId={activePet?.id} onSelecionar={selecionar} onNovo={() => { setMensagem(''); setModo('novo') }} />
          {activePet && (
            <PetFicha
              key={activePet.id}
              pet={activePet}
              onEditar={() => { setMensagem(''); setModo('editar') }}
              onExcluir={() => setConfirmando(true)}
              onAtualizar={(mudancas) => atualizarPet(activePet.id, mudancas)}
            />
          )}
        </>
      )}

      {modo === 'ver' && <BackupPanel />}

      <p className="aviso-local">
        Os dados dos seus pets ficam salvos apenas neste navegador e não sincronizam entre dispositivos.
        Limpar os dados do navegador pode apagá-los.
      </p>

      <ConfirmDialog
        aberto={confirmando}
        titulo={`Excluir ${activePet?.nome ?? 'este pet'}?`}
        confirmarRotulo="Excluir pet"
        perigo
        ocupado={excluindo}
        onConfirmar={confirmarExclusao}
        onCancelar={() => setConfirmando(false)}
      >
        <p>
          Isto apaga a ficha, a foto, as vacinas e <strong>todos os registros do Diário</strong> associados a{' '}
          {activePet?.nome}. A ação não pode ser desfeita.
        </p>
      </ConfirmDialog>
    </PageLayout>
  )
}
