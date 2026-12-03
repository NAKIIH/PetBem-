import { Link } from 'react-router-dom'
import logomark from '../assets/logomark.png'

// Usa a logo mark enviada pelo grupo (arquivo extraído, sem redesenho).
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="PetBem, página inicial">
      <img className="logo__img" src={logomark} alt="" width="40" height="38" />
      <span className="logo__texto">PetBem</span>
    </Link>
  )
}
