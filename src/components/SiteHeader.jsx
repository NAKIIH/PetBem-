import Logo from './Logo.jsx'
import MainNav from './MainNav.jsx'
import ActivePetChip from './ActivePetChip.jsx'
import './navigation.css'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Logo />
        <MainNav />
        <ActivePetChip />
      </div>
    </header>
  )
}
