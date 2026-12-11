import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import SiteHeader from './components/SiteHeader.jsx'
import BottomNav from './components/BottomNav.jsx'
import Inicio from './pages/Inicio.jsx'
import MeuPet from './pages/MeuPet.jsx'
import Diario from './pages/Diario.jsx'
import Tradutor from './pages/Tradutor.jsx'

const titulos = { '/meu-pet': 'Meu Pet', '/diario': 'Diário', '/tradutor': 'Tradutor' }

export default function App() {
  const { pathname } = useLocation()
  // O título da aba muda com a página (ajuda leitores de tela e o histórico do navegador).
  useEffect(() => {
    document.title = titulos[pathname] ? `${titulos[pathname]} · PetBem` : 'PetBem'
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo" className="app__main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/meu-pet" element={<MeuPet />} />
          <Route path="/diario" element={<Diario />} />
          <Route path="/tradutor" element={<Tradutor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
