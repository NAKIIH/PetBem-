import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { PetsProvider } from './context/PetsContext.jsx'
import { DiarioProvider } from './context/DiarioContext.jsx'
import './styles/tokens.css'
import './styles/global.css'
import './styles/forms.css'

// HashRouter: funciona em hospedagem estática (GitHub Pages) sem configurar redirecionamentos.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <PetsProvider>
          <DiarioProvider>
            <App />
          </DiarioProvider>
        </PetsProvider>
      </HashRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)

// Pede ao navegador para não apagar os dados do site por falta de espaço (os dados só existem neste aparelho).
try {
  navigator.storage?.persist?.()?.catch?.(() => {})
} catch {
  /* sem suporte: segue normalmente */
}
