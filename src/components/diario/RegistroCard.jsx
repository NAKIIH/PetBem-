import { dataLonga } from '../../data/datas.js'

const categorias = [
  ['alimentacao', 'Alimentação'],
  ['sono', 'Sono'],
  ['atividades', 'Atividades'],
  ['estresse', 'Situações de estresse'],
  ['observacoes', 'Observações'],
]

// Mostra um registro exatamente como foi escrito pelo tutor: nenhuma interpretação automática.
export default function RegistroCard({ registro, mostrarData = false, onEditar, onExcluir, onAbrir }) {
  const data = dataLonga(registro.data)
  const linhas = categorias.filter(([chave]) => registro[chave])
  return (
    <article className="registro">
      {mostrarData && <h3 className="registro__data">{data}</h3>}
      {registro.comportamentos.length > 0 && (
        <ul className="chips" aria-label="Comportamentos observados">
          {registro.comportamentos.map((c) => <li key={c}>{c}</li>)}
        </ul>
      )}
      {linhas.length > 0 && (
        <dl className="registro__linhas">
          {linhas.map(([chave, rotulo]) => (
            <div key={chave}>
              <dt>{rotulo}</dt>
              <dd>{registro[chave]}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="acoes acoes--pequeno">
        {onAbrir && (
          <button type="button" className="botao botao--pequeno botao--secundario" onClick={onAbrir}>
            Ver no calendário<span className="sr-only"> ({data})</span>
          </button>
        )}
        <button type="button" className="botao botao--pequeno botao--secundario" onClick={onEditar}>
          Editar<span className="sr-only"> registro de {data}</span>
        </button>
        <button type="button" className="botao botao--pequeno botao--secundario botao--perigo-contorno" onClick={onExcluir}>
          Excluir<span className="sr-only"> registro de {data}</span>
        </button>
      </div>
    </article>
  )
}
