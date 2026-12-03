import usePetFoto from '../../context/usePetFoto.js'

// Pata usada como marcador quando o animal não tem foto.
export function Pata() {
  return (
    <svg viewBox="0 0 64 64" className="pet-avatar__pata" focusable="false" aria-hidden="true">
      <g stroke="var(--marrom)" strokeWidth="2.5" strokeLinejoin="round" fill="var(--caramelo)">
        <ellipse cx="16" cy="29" rx="6" ry="8" transform="rotate(-20 16 29)" />
        <ellipse cx="26" cy="17" rx="6" ry="8.5" transform="rotate(-8 26 17)" />
        <ellipse cx="40" cy="17" rx="6" ry="8.5" transform="rotate(8 40 17)" />
        <ellipse cx="50" cy="29" rx="6" ry="8" transform="rotate(20 50 29)" />
        <path d="M33 31 C22 31 14 41 14 49 C14 56 20 57 26 55 C30 54 36 54 40 55 C46 57 52 56 52 49 C52 41 44 31 33 31Z" />
      </g>
    </svg>
  )
}

// Foto do animal ou, se não houver, uma pata. A imagem é decorativa (o nome vem ao lado).
export default function PetAvatar({ pet, className = '' }) {
  const foto = usePetFoto(pet)
  return (
    <span className={`pet-avatar ${className}`} aria-hidden="true">
      {foto ? <img src={foto} alt="" className="pet-avatar__img" /> : <Pata />}
    </span>
  )
}
