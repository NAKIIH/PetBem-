import { NavLink } from 'react-router-dom'
import { navItems } from './navItems.jsx'

// Navegação horizontal do desktop.
export default function MainNav() {
  return (
    <nav className="main-nav" aria-label="Principal">
      <ul>
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.to === '/'} className="main-nav__link">
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
