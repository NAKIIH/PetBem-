// Ilustrações dos três cartões de ferramentas (autorais, estilo traço marrom + cores da paleta).
const linha = { stroke: 'var(--marrom)', strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' }
const base = { viewBox: '0 0 64 64', 'aria-hidden': true, focusable: 'false' }

export function MeuPetArt() {
  return (
    <svg {...base}>
      <g {...linha} fill="var(--caramelo)">
        <ellipse cx="16" cy="29" rx="6" ry="8" transform="rotate(-20 16 29)" />
        <ellipse cx="26" cy="17" rx="6" ry="8.5" transform="rotate(-8 26 17)" />
        <ellipse cx="40" cy="17" rx="6" ry="8.5" transform="rotate(8 40 17)" />
        <ellipse cx="50" cy="29" rx="6" ry="8" transform="rotate(20 50 29)" />
        <path d="M33 31 C22 31 14 41 14 49 C14 56 20 57 26 55 C30 54 36 54 40 55 C46 57 52 56 52 49 C52 41 44 31 33 31Z" />
      </g>
      <path
        d="M33 52 C27 48 25 44 28 42 C30 41 32 42 33 44 C34 42 36 41 38 42 C41 44 39 48 33 52Z"
        fill="var(--creme)"
        stroke="var(--marrom)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DiarioArt() {
  return (
    <svg {...base}>
      <g {...linha}>
        <path d="M32 18 C26 14 17 13 8 14 V50 C17 49 26 50 32 54 Z" fill="var(--branco-quente)" />
        <path d="M32 18 C38 14 47 13 56 14 V50 C47 49 38 50 32 54 Z" fill="var(--creme)" />
        <path d="M14 22 q8 0 13 2 M14 29 q8 0 13 2 M14 36 q8 0 13 2" fill="none" strokeWidth={2} />
        <path d="M38 24 q6 -2 12 -1 M38 31 q6 -2 12 -1" fill="none" strokeWidth={2} />
        <path d="M44 46 L58 20 L63 23 L49 49 L43 51 Z" fill="var(--amarelo-pastel)" />
        <path d="M58 20 L61 14 L66 17 L63 23" fill="var(--verde-salvia)" strokeWidth={2} />
      </g>
    </svg>
  )
}

export function TradutorArt() {
  return (
    <svg {...base}>
      <g {...linha}>
        <path d="M44 44 L58 58" fill="none" strokeWidth={5} />
        <circle cx="27" cy="27" r="19" fill="var(--branco-quente)" />
        <circle cx="27" cy="27" r="14" fill="var(--bege)" strokeWidth={2} />
        <path d="M14 18 C12 12 18 8 22 12 L24 17 Z" fill="var(--caramelo)" strokeWidth={2} />
        <path d="M40 18 C42 12 36 8 32 12 L30 17 Z" fill="var(--caramelo)" strokeWidth={2} />
        <ellipse cx="27" cy="27" rx="9" ry="8" fill="var(--creme)" strokeWidth={2} />
        <path d="M24 29 q3 3 6 0" fill="none" strokeWidth={2} />
      </g>
      <circle cx="23" cy="25" r="1.6" fill="var(--marrom)" />
      <circle cx="31" cy="25" r="1.6" fill="var(--marrom)" />
      <ellipse cx="27" cy="28" rx="2.2" ry="1.6" fill="var(--marrom)" />
    </svg>
  )
}
