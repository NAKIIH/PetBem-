import { useEffect, useState } from 'react'
import { ilustracoes } from '../illustrations/tradutor/index.js'

export const temIlustracao = (id) => Boolean(id && ilustracoes[id])

function Pendente() {
  return (
    <svg viewBox="0 0 64 64" className="postura__pendente" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="56" height="56" rx="12" fill="var(--bege)" stroke="var(--marrom)" strokeWidth="2" strokeDasharray="5 4" />
      <g fill="none" stroke="var(--marrom-suave)" strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="22" cy="27" rx="3.5" ry="4.5" />
        <ellipse cx="30" cy="20" rx="3.5" ry="4.5" />
        <ellipse cx="39" cy="20" rx="3.5" ry="4.5" />
        <ellipse cx="46" cy="27" rx="3.5" ry="4.5" />
        <path d="M33 31c-6 0-10 5-10 9 0 4 3 4 7 3 2-.5 4-.5 6 0 4 1 7 1 7-3 0-4-4-9-10-9Z" />
      </g>
    </svg>
  )
}

// Imagem WebP individual (src), ou ilustração SVG registrada (id); se falhar, quadro tracejado "em preparação".
export default function Ilustracao({ id, src, alt = '' }) {
  const [falhou, setFalhou] = useState(false)
  useEffect(() => setFalhou(false), [src])
  if (src && !falhou) {
    return <img className="postura__img" src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFalhou(true)} />
  }
  const Arte = id ? ilustracoes[id] : null
  return Arte ? <Arte /> : <Pendente />
}
