import PageLayout from '../components/PageLayout.jsx'

export default function Tradutor() {
  return (
    <PageLayout
      rotulo="Ferramenta"
      titulo="Tradutor de comportamento"
      descricao="Biblioteca visual de posturas e expressões por espécie."
      tom="#F6E3D2"
    >
      <section className="pagina__temporario" aria-labelledby="temp-titulo">
        <h2 id="temp-titulo">Conteúdo temporário</h2>
        <p>Aqui ficará a biblioteca visual por espécie, após a validação do conteúdo (Etapa 5).</p>
        
      </section>
    </PageLayout>
  )
}
