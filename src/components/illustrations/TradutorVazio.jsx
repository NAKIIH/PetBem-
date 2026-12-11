// Estado "em preparação" do Tradutor: lupa sobre uma pata, com folhas (autoral, traço marrom + paleta).
const linha = { stroke: 'var(--marrom)', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }

export default function TradutorVazio() {
  return (
    <svg viewBox="0 0 240 170" role="img" aria-label="Lupa sobre uma pata, representando o conteúdo em preparação" className="vazio__arte">
      <ellipse cx="120" cy="92" rx="104" ry="70" fill="var(--bege)" />
      <g {...linha}>
        <path d="M30 150 C16 122 30 98 52 90 C60 114 52 138 30 150Z" fill="var(--verde-salvia)" />
        <path d="M30 150 C36 130 44 110 52 90" fill="none" strokeWidth="2" />
        <path d="M212 148 C226 122 214 100 192 94 C184 118 192 140 212 148Z" fill="var(--verde-salvia)" />
        <path d="M212 148 C206 130 200 112 192 94" fill="none" strokeWidth="2" />
        <circle cx="112" cy="78" r="44" fill="var(--branco-quente)" />
        <path d="M144 110 L176 142" strokeWidth="9" />
        <path d="M144 110 L176 142" stroke="var(--caramelo)" strokeWidth="4" />
        <g transform="translate(112 80) scale(0.9) translate(-33 -35)" fill="var(--caramelo)" strokeWidth="2.2">
          <ellipse cx="16" cy="29" rx="6" ry="8" transform="rotate(-20 16 29)" />
          <ellipse cx="26" cy="17" rx="6" ry="8.5" transform="rotate(-8 26 17)" />
          <ellipse cx="40" cy="17" rx="6" ry="8.5" transform="rotate(8 40 17)" />
          <ellipse cx="50" cy="29" rx="6" ry="8" transform="rotate(20 50 29)" />
          <path d="M33 31 C22 31 14 41 14 49 C14 56 20 57 26 55 C30 54 36 54 40 55 C46 57 52 56 52 49 C52 41 44 31 33 31Z" />
        </g>
      </g>
    </svg>
  )
}
