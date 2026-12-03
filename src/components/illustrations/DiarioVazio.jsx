// Estado vazio do Diário: caderno aberto com lápis e folhas (autoral, traço marrom + paleta).
const linha = { stroke: 'var(--marrom)', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

export default function DiarioVazio() {
  return (
    <svg viewBox="0 0 240 170" role="img" aria-label="Caderno aberto com um lápis, esperando o primeiro registro" className="vazio__arte">
      <ellipse cx="120" cy="92" rx="104" ry="70" fill="var(--bege)" />
      <g {...linha}>
        <path d="M30 150 C16 122 30 98 52 90 C60 114 52 138 30 150Z" fill="var(--verde-salvia)" />
        <path d="M30 150 C36 130 44 110 52 90" fill="none" strokeWidth="2" />
        <path d="M120 52 C98 40 66 38 38 42 V128 C66 124 98 126 120 138 Z" fill="var(--branco-quente)" />
        <path d="M120 52 C142 40 174 38 202 42 V128 C174 124 142 126 120 138 Z" fill="var(--creme)" />
        <path d="M52 62 q22 -2 56 6 M52 80 q22 -2 56 6 M52 98 q22 -2 56 6" fill="none" strokeWidth="2" />
        <path d="M134 68 q28 -8 56 -6 M134 86 q28 -8 56 -6" fill="none" strokeWidth="2" />
        <path d="M150 124 L186 50 L198 57 L162 131 L147 135 Z" fill="var(--amarelo-pastel)" />
        <path d="M186 50 L191 40 L203 47 L198 57" fill="var(--verde-salvia)" strokeWidth="2" />
        <path d="M206 26 c-5-4-9 0-7 4 c2 3 7 6 7 6 s5-3 7-6 c2-4-2-8-7-4z" fill="var(--caramelo)" strokeWidth="2" />
      </g>
    </svg>
  )
}
