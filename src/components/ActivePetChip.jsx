import { Link } from 'react-router-dom'
import { usePets } from '../context/PetsContext.jsx'
import usePetFoto from '../context/usePetFoto.js'

// Animal ativo no cabeçalho. Leva ao Meu Pet, onde o perfil pode ser trocado.
export default function ActivePetChip() {
  const { activePet } = usePets()
  const foto = usePetFoto(activePet)
  return (
    <Link
      to="/meu-pet"
      className="pet-chip"
      aria-label={activePet ? `Animal ativo: ${activePet.nome}. Abrir Meu Pet` : 'Nenhum animal ativo. Abrir Meu Pet para cadastrar'}
    >
      <span className="pet-chip__avatar" aria-hidden="true">
        {foto ? <img src={foto} alt="" className="pet-chip__foto" /> : activePet ? activePet.nome.charAt(0).toUpperCase() : '?'}
      </span>
      <span className="pet-chip__texto">
        <span className="pet-chip__rotulo">Animal ativo</span>
        <span className="pet-chip__nome">{activePet ? activePet.nome : 'Nenhum ainda'}</span>
      </span>
    </Link>
  )
}
