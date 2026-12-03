import { Link } from 'react-router-dom'
import HeroPets from '../components/illustrations/HeroPets.jsx'
import { MeuPetArt, DiarioArt, TradutorArt } from '../components/illustrations/ToolIcons.jsx'
import './Inicio.css'

const ferramentas = [
  {
    to: '/meu-pet',
    titulo: 'Meu Pet',
    texto: 'Cadastre seus animais e mantenha ficha, vacinação e características em um só lugar.',
    Arte: MeuPetArt,
  },
  {
    to: '/diario',
    titulo: 'Diário',
    texto: 'Registre o comportamento do seu pet dia a dia e acompanhe o histórico.',
    Arte: DiarioArt,
  },
  {
    to: '/tradutor',
    titulo: 'Tradutor',
    texto: 'Descubra o que posturas e expressões podem sinalizar. Não precisa de cadastro.',
    Arte: TradutorArt,
  },
]

function Seta() {
  return (
    <svg className="card-ferramenta__seta" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Inicio() {
  return (
    <div className="inicio">
      <section className="hero" aria-labelledby="hero-titulo">
        <div className="hero__texto">
          <h1 id="hero-titulo">Cuidar de quem você ama começa com informação, atenção e carinho.</h1>
          <p>
            Acompanhe o bem-estar do seu pet, registre o dia a dia e aprenda a entender melhor o
            comportamento dele.
          </p>
          <div className="hero__acoes">
            <Link className="botao" to="/meu-pet">Começar no Meu Pet</Link>
            <Link className="botao botao--secundario" to="/tradutor">Conhecer o Tradutor</Link>
          </div>
        </div>
        <div className="hero__arte">
          <HeroPets />
        </div>
      </section>

      <section className="ferramentas" aria-labelledby="ferramentas-titulo">
        <h2 id="ferramentas-titulo" className="sr-only">Ferramentas do PetBem</h2>
        <ul className="ferramentas__lista">
          {ferramentas.map(({ to, titulo, texto, Arte }) => (
            <li key={to}>
              <Link to={to} className="card-ferramenta">
                <span className="card-ferramenta__arte"><Arte /></span>
                <span className="card-ferramenta__corpo">
                  <span className="card-ferramenta__titulo">{titulo}</span>
                  <span className="card-ferramenta__texto">{texto}</span>
                </span>
                <Seta />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="avisos" aria-label="Sobre o PetBem">
        <p>
          <strong>Gratuito e sem login.</strong> Os dados dos seus pets ficam salvos apenas neste
          navegador e não sincronizam entre dispositivos. Limpar os dados do navegador pode apagá-los.
        </p>
        <p>
          <strong>Conteúdo educativo.</strong> O PetBem não faz diagnósticos. Em caso de dúvida sobre
          a saúde do seu pet, consulte um médico-veterinário.
        </p>
      </section>
    </div>
  )
}
