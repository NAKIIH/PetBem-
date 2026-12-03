import { NavLink } from 'react-router-dom'
import { navItems } from './navItems.jsx'

// Navegação inferior do celular (visível só em telas estreitas, via CSS).
export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Principal (celular)">
      <ul>
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.to === '/'} className="bottom-nav__link">
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
