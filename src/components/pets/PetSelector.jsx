import PetAvatar from './PetAvatar.jsx'
import { rotuloEspecie } from '../../data/especies.js'

// Lista dos animais cadastrados. Selecionar um animal o torna o animal ativo.
export default function PetSelector({ pets, activeId, onSelecionar, onNovo }) {
  return (
    <nav className="seletor" aria-label="Seus animais">
      <ul className="seletor__lista">
        {pets.map((pet) => {
          const ativo = pet.id === activeId
          return (
            <li key={pet.id}>
              <button type="button" className="seletor__item" aria-pressed={ativo} onClick={() => onSelecionar(pet.id)}>
                <PetAvatar pet={pet} className="pet-avatar--pequeno" />
                <span className="seletor__texto">
                  <span className="seletor__nome">{pet.nome}</span>
                  <span className="seletor__especie">{ativo ? 'Ativo · ' : ''}{rotuloEspecie(pet.especie)}</span>
                </span>
              </button>
            </li>
          )
        })}
        <li>
          <button type="button" className="seletor__item seletor__item--novo" onClick={onNovo}>
            <span className="seletor__mais" aria-hidden="true">+</span>
            <span className="seletor__nome">Adicionar pet</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
