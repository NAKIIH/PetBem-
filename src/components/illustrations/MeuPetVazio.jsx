// Estado vazio do Meu Pet: moldura de foto esperando o primeiro animal (autoral, traço marrom + paleta).
const linha = { stroke: 'var(--marrom)', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

export default function MeuPetVazio() {
  return (
    <svg viewBox="0 0 240 190" role="img" aria-label="Moldura de foto vazia com uma pata, esperando o primeiro pet" className="vazio__arte">
      <ellipse cx="120" cy="100" rx="104" ry="78" fill="var(--bege)" />
      <g {...linha}>
        <path d="M34 160 C20 130 34 104 58 96 C66 122 58 148 34 160Z" fill="var(--verde-salvia)" />
        <path d="M34 160 C40 140 48 120 58 96" fill="none" strokeWidth="2" />
        <path d="M208 156 C222 128 210 104 188 98 C178 124 186 146 208 156Z" fill="var(--verde-salvia)" />
        <path d="M208 156 C202 136 196 118 188 98" fill="none" strokeWidth="2" />
        <g transform="rotate(-6 120 96)">
          <rect x="70" y="34" width="100" height="120" rx="12" fill="var(--branco-quente)" />
          <rect x="80" y="44" width="80" height="80" rx="8" fill="var(--amarelo-pastel)" />
          <g transform="translate(120 84) scale(0.55) translate(-33 -35)" fill="var(--caramelo)">
            <ellipse cx="16" cy="29" rx="6" ry="8" transform="rotate(-20 16 29)" />
            <ellipse cx="26" cy="17" rx="6" ry="8.5" transform="rotate(-8 26 17)" />
            <ellipse cx="40" cy="17" rx="6" ry="8.5" transform="rotate(8 40 17)" />
            <ellipse cx="50" cy="29" rx="6" ry="8" transform="rotate(20 50 29)" />
            <path d="M33 31 C22 31 14 41 14 49 C14 56 20 57 26 55 C30 54 36 54 40 55 C46 57 52 56 52 49 C52 41 44 31 33 31Z" />
          </g>
          <path d="M92 140 h56" fill="none" />
        </g>
        <path d="M188 52 c-5-4-9 0-7 4 c2 3 7 6 7 6 s5-3 7-6 c2-4-2-8-7-4z" fill="var(--caramelo)" strokeWidth="2" />
      </g>
    </svg>
  )
}
