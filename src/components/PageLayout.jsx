// Estrutura de página compartilhada: topo com título e área de conteúdo.
export default function PageLayout({ rotulo, titulo, descricao, tom, children }) {
  return (
    <div className="pagina">
      <header className="pagina__topo" style={tom ? { '--tom-pagina': tom } : undefined}>
        {rotulo && <span className="pagina__rotulo">{rotulo}</span>}
        <h1>{titulo}</h1>
        {descricao && <p>{descricao}</p>}
      </header>
      {children}
    </div>
  )
}
