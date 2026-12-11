import { useId, useRef, useState } from 'react'
import PetAvatar from './PetAvatar.jsx'
import Vacinas from './Vacinas.jsx'
import TextoEditavel from './TextoEditavel.jsx'
import { obterEspecie, rotuloEspecie, rotuloSexo } from '../../data/especies.js'
import { calcularIdade, formatarIdade, formatarPeso, formatarData } from '../../data/idade.js'

const abas = [
  { id: 'info', rotulo: 'Informações' },
  { id: 'vacinacao', rotulo: 'Vacinação' },
  { id: 'comportamento', rotulo: 'Comportamento' },
  { id: 'observacoes', rotulo: 'Observações' },
]

// Ficha do animal ativo, com abas (padrão de abas acessível: setas, Home e End).
export default function PetFicha({ pet, onEditar, onExcluir, onAtualizar }) {
  const uid = useId()
  const [aba, setAba] = useState('info')
  const tituloRef = useRef(null)
  const especie = obterEspecie(pet.especie)
  // Só mostra o que foi informado, para a ficha não ficar cheia de "Não informado".
  const chips = [
    calcularIdade(pet) ? formatarIdade(pet) : null,
    pet.peso?.valor != null ? formatarPeso(pet.peso) : null,
    pet.sexo !== 'nao-informado' ? rotuloSexo(pet.sexo) : null,
  ].filter(Boolean)

  const aoTeclar = (e) => {
    const i = abas.findIndex((a) => a.id === aba)
    let novo = null
    if (e.key === 'ArrowRight') novo = (i + 1) % abas.length
    else if (e.key === 'ArrowLeft') novo = (i - 1 + abas.length) % abas.length
    else if (e.key === 'Home') novo = 0
    else if (e.key === 'End') novo = abas.length - 1
    if (novo === null) return
    e.preventDefault()
    setAba(abas[novo].id)
    document.getElementById(`${uid}-aba-${abas[novo].id}`)?.focus()
  }

  return (
    <article className="ficha" aria-labelledby="ficha-titulo">
      <div className="ficha__cabeca">
        <div className="ficha__moldura"><PetAvatar pet={pet} className="pet-avatar--grande" /></div>
        <div className="ficha__identidade">
          <h2 id="ficha-titulo" ref={tituloRef} tabIndex={-1}>{pet.nome}</h2>
          <p className="ficha__sub">{rotuloEspecie(pet.especie)}{pet.raca ? ` · ${pet.raca}` : ''}</p>
          {chips.length > 0 && (
            <ul className="ficha__chips">
              {chips.map((c) => <li key={c}>{c}</li>)}
            </ul>
          )}
        </div>
        <div className="ficha__acoes">
          <button type="button" className="botao botao--secundario" onClick={onEditar}>Editar perfil</button>
          <button type="button" className="botao botao--secundario botao--perigo-contorno" onClick={onExcluir}>Excluir pet</button>
        </div>
      </div>

      <div className="abas" role="tablist" aria-label={`Ficha de ${pet.nome}`} onKeyDown={aoTeclar}>
        {abas.map((a) => (
          <button
            key={a.id}
            id={`${uid}-aba-${a.id}`}
            type="button"
            role="tab"
            className="abas__aba"
            aria-selected={aba === a.id}
            aria-controls={`${uid}-painel-${a.id}`}
            tabIndex={aba === a.id ? 0 : -1}
            onClick={() => setAba(a.id)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>

      {abas.map((a) => (
        <div
          key={a.id}
          id={`${uid}-painel-${a.id}`}
          role="tabpanel"
          aria-labelledby={`${uid}-aba-${a.id}`}
          className="abas__painel"
          hidden={aba !== a.id}
        >
          {aba === a.id && a.id === 'info' && (
            <>
              <h3>Sobre {pet.nome}</h3>
              <dl className="dados">
                <div><dt>Espécie</dt><dd>{rotuloEspecie(pet.especie)}</dd></div>
                <div><dt>{especie?.raca.rotulo ?? 'Raça'}</dt><dd>{pet.raca || 'Não informado'}</dd></div>
                <div><dt>Idade</dt><dd>{formatarIdade(pet)}</dd></div>
                {pet.nascimento && <div><dt>Nascimento</dt><dd>{formatarData(pet.nascimento)}</dd></div>}
                <div><dt>Peso</dt><dd>{formatarPeso(pet.peso)}</dd></div>
                <div><dt>Sexo</dt><dd>{rotuloSexo(pet.sexo)}</dd></div>
                <div><dt>Cadastrado em</dt><dd>{formatarData(pet.criadoEm)}</dd></div>
              </dl>
            </>
          )}
          {aba === a.id && a.id === 'vacinacao' && <Vacinas pet={pet} onMudar={(vacinas) => onAtualizar({ vacinas })} />}
          {aba === a.id && a.id === 'comportamento' && (
            <>
              <p className="nota">Estas são observações suas sobre {pet.nome}, não um diagnóstico.</p>
              <TextoEditavel
                titulo="Características"
                valor={pet.caracteristicas}
                dica="Como ele costuma ser? Por exemplo: brincalhão, tímido, calmo, curioso."
                vazio="Nenhuma característica registrada ainda."
                onSalvar={(texto) => onAtualizar({ caracteristicas: texto })}
              />
              <TextoEditavel
                titulo="Medos e sensibilidades"
                valor={pet.sensibilidades}
                dica="Barulhos, lugares, situações ou pessoas que costumam incomodar."
                vazio="Nada registrado ainda."
                onSalvar={(texto) => onAtualizar({ sensibilidades: texto })}
              />
            </>
          )}
          {aba === a.id && a.id === 'observacoes' && (
            <TextoEditavel
              titulo="Observações livres"
              valor={pet.observacoes}
              dica="Rotina, gostos, cuidados do dia a dia ou qualquer coisa que queira lembrar."
              vazio="Nenhuma observação registrada ainda."
              max={2000}
              onSalvar={(texto) => onAtualizar({ observacoes: texto })}
            />
          )}
        </div>
      ))}
    </article>
  )
}
