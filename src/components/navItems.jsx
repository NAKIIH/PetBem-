// Itens do menu principal, compartilhados entre o cabeçalho (desktop) e a barra inferior (celular).
const props = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

export const navItems = [
  {
    to: '/',
    label: 'Início',
    icon: (
      <svg {...props}>
        <path d="M3.5 11 12 4l8.5 7" />
        <path d="M5.5 10v9.5h13V10" />
        <path d="M10 19.5v-5h4v5" />
      </svg>
    ),
  },
  {
    to: '/meu-pet',
    label: 'Meu Pet',
    icon: (
      <svg {...props}>
        <ellipse cx="7" cy="10" rx="1.7" ry="2.2" />
        <ellipse cx="11" cy="6.8" rx="1.7" ry="2.2" />
        <ellipse cx="16" cy="7.4" rx="1.7" ry="2.2" />
        <ellipse cx="19" cy="11.5" rx="1.6" ry="2.1" />
        <path d="M8 18c0-3 2.2-5 4.2-5s4.3 2 4.3 4.7c0 1.7-1.4 2.3-2.6 2-.9-.2-1.2-.4-1.7-.4s-.8.2-1.7.4C9.3 20 8 19.6 8 18Z" />
      </svg>
    ),
  },
  {
    to: '/diario',
    label: 'Diário',
    icon: (
      <svg {...props}>
        <path d="M12 6.5C10.3 5.3 7.8 4.8 4.5 5v13c3.3-.2 5.8.3 7.5 1.5 1.7-1.2 4.2-1.7 7.5-1.5V5c-3.3-.2-5.8.3-7.5 1.5Z" />
        <path d="M12 6.5v13" />
      </svg>
    ),
  },
  {
    to: '/tradutor',
    label: 'Tradutor',
    icon: (
      <svg {...props}>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
        <path d="M8.2 10.5c.6-1.3 1.4-1.9 2.3-1.9s1.7.6 2.3 1.9c-.6 1.3-1.4 1.9-2.3 1.9s-1.7-.6-2.3-1.9Z" />
      </svg>
    ),
  },
]
