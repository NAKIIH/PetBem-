import { Component } from 'react'

// Rede de segurança: se uma tela quebrar por um erro inesperado, mostra uma mensagem acolhedora em vez de uma página em branco.
export default class ErrorBoundary extends Component {
  state = { erro: null }

  static getDerivedStateFromError(erro) {
    return { erro }
  }

  componentDidCatch(erro, info) {
    console.error('PetBem: erro inesperado', erro, info?.componentStack)
  }

  render() {
    if (!this.state.erro) return this.props.children
    return (
      <main className="erro-global" role="alert">
        <h1>Algo deu errado</h1>
        <p>Ocorreu um problema inesperado ao mostrar esta página. Seus dados continuam salvos neste navegador.</p>
        <div className="acoes">
          <button type="button" className="botao" onClick={() => window.location.reload()}>Recarregar a página</button>
          <button
            type="button"
            className="botao botao--secundario"
            onClick={() => { window.location.hash = '#/'; window.location.reload() }}
          >
            Voltar ao início
          </button>
        </div>
      </main>
    )
  }
}
