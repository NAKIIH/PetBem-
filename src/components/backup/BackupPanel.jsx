import { useId, useState } from 'react'
import ConfirmDialog from '../ConfirmDialog.jsx'
import { usePets } from '../../context/PetsContext.jsx'
import { useDiario } from '../../context/DiarioContext.jsx'
import {
  TAMANHO_MAX_ARQUIVO, baixarBackup, montarBackup, obterUltimoBackup, registrarUltimoBackup, restaurarBackup, validarBackup,
} from '../../storage/backup.js'

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`
const dataHora = (iso) => {
  const d = iso ? new Date(iso) : null
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : null
}

// Exportar e importar um backup em JSON (fichas, fotos e Diário). A importação substitui tudo, depois de uma prévia.
export default function BackupPanel() {
  const uid = useId()
  const { pets, activePetId, recarregar: recarregarPets } = usePets()
  const { registros, recarregar: recarregarDiario } = useDiario()
  const [ocupado, setOcupado] = useState(false)
  const [ultimo, setUltimo] = useState(() => obterUltimoBackup())
  const [msg, setMsg] = useState(null) // { tipo: 'ok' | 'aviso' | 'erro', texto }
  const [previa, setPrevia] = useState(null) // resultado de validarBackup (ok)
  const temDados = pets.length > 0 || registros.length > 0

  const exportar = async () => {
    setOcupado(true)
    setMsg(null)
    try {
      const { backup, fotosNaoIncluidas } = await montarBackup({ pets, activePetId, registros })
      const nome = baixarBackup(backup)
      registrarUltimoBackup()
      setUltimo(obterUltimoBackup())
      setMsg({
        tipo: fotosNaoIncluidas ? 'aviso' : 'ok',
        texto: `Backup gerado: ${nome}. Procure o arquivo na pasta de downloads e guarde-o em um lugar seguro.` +
          (fotosNaoIncluidas ? ` ${plural(fotosNaoIncluidas, 'foto não pôde', 'fotos não puderam')} ser incluída${fotosNaoIncluidas === 1 ? '' : 's'}.` : ''),
      })
    } catch {
      setMsg({ tipo: 'erro', texto: 'Não foi possível gerar o backup. Tente novamente.' })
    } finally {
      setOcupado(false)
    }
  }

  const escolherArquivo = async (e) => {
    const arquivo = e.target.files?.[0]
    e.target.value = ''
    if (!arquivo) return
    setMsg(null)
    if (arquivo.size > TAMANHO_MAX_ARQUIVO) {
      setMsg({ tipo: 'erro', texto: 'O arquivo é grande demais (limite de 30 MB). Confira se ele é mesmo um backup do PetBem.' })
      return
    }
    let texto
    try {
      texto = await arquivo.text()
    } catch {
      setMsg({ tipo: 'erro', texto: 'Não foi possível abrir o arquivo. Tente escolher de novo.' })
      return
    }
    const r = validarBackup(texto)
    if (!r.ok) setMsg({ tipo: 'erro', texto: r.mensagem })
    else setPrevia(r)
  }

  const confirmarImportacao = async () => {
    setOcupado(true)
    const { resumo, dados } = previa
    const r = await restaurarBackup(dados)
    setOcupado(false)
    setPrevia(null)
    if (!r.ok) {
      setMsg({ tipo: 'erro', texto: 'Não foi possível salvar os dados importados neste navegador (o armazenamento pode estar cheio ou bloqueado). Nada foi alterado.' })
      return
    }
    recarregarPets()
    recarregarDiario()
    const ign = resumo.ignorados
    const notas = []
    const ignoradosTotal = ign.pets + ign.registros
    if (ignoradosTotal > 0) notas.push(`${plural(ignoradosTotal, 'item do arquivo estava incompleto ou repetido e foi ignorado', 'itens do arquivo estavam incompletos ou repetidos e foram ignorados')}`)
    if (r.fotosNaoSalvas > 0) notas.push(`${plural(r.fotosNaoSalvas, 'foto não pôde', 'fotos não puderam')} ser salva${r.fotosNaoSalvas === 1 ? '' : 's'} neste navegador`)
    setMsg({
      tipo: notas.length ? 'aviso' : 'ok',
      texto: `Backup importado: ${plural(resumo.pets, 'animal', 'animais')}, ${plural(resumo.registros, 'registro', 'registros')} do Diário e ${plural(resumo.fotos, 'foto', 'fotos')}.` +
        (notas.length ? ` Atenção: ${notas.join('; ')}.` : ''),
    })
  }

  const feitoEm = previa ? dataHora(previa.resumo.exportadoEm) : null

  return (
    <section className="backup" aria-labelledby={`${uid}-t`}>
      <h2 id={`${uid}-t`}>Backup dos seus dados</h2>
      <p>
        Seus dados ficam só neste navegador. Exporte um backup para guardá-los ou levá-los a outro aparelho. O arquivo
        reúne as fichas, as fotos e o Diário, e traz informações dos seus pets: guarde-o em um lugar seguro.
      </p>
      <div className="acoes">
        <button type="button" className="botao" onClick={exportar} disabled={ocupado || !temDados}>
          {ocupado && !previa ? 'Aguarde…' : 'Exportar backup'}
        </button>
        <label className="botao botao--secundario backup__arquivo">
          Importar backup
          <input type="file" accept=".json,application/json" className="backup__input" onChange={escolherArquivo} disabled={ocupado} />
        </label>
      </div>
      <p className="campo__dica backup__ultimo">
        {!temDados && 'Ainda não há dados para exportar. '}
        {ultimo && dataHora(ultimo) ? `Último backup neste navegador: ${dataHora(ultimo)}.` : 'Você ainda não fez backup neste navegador.'}
      </p>

      {msg && (
        <p className={`aviso ${msg.tipo === 'erro' ? 'aviso--erro' : 'aviso--ok'}`} role={msg.tipo === 'erro' ? 'alert' : 'status'}>
          {msg.texto}
        </p>
      )}

      <ConfirmDialog
        aberto={Boolean(previa)}
        titulo="Importar este backup?"
        confirmarRotulo="Importar e substituir"
        perigo
        ocupado={ocupado}
        onConfirmar={confirmarImportacao}
        onCancelar={() => setPrevia(null)}
      >
        {previa && (
          <>
            <p>
              {feitoEm ? `Backup feito em ${feitoEm}. ` : ''}Contém{' '}
              <strong>{plural(previa.resumo.pets, 'animal', 'animais')}</strong>,{' '}
              <strong>{plural(previa.resumo.registros, 'registro', 'registros')} do Diário</strong> e{' '}
              <strong>{plural(previa.resumo.fotos, 'foto', 'fotos')}</strong>.
            </p>
            {previa.resumo.ignorados.pets + previa.resumo.ignorados.registros > 0 && (
              <p>
                {plural(previa.resumo.ignorados.pets + previa.resumo.ignorados.registros, 'item está incompleto ou repetido e será ignorado', 'itens estão incompletos ou repetidos e serão ignorados')}.
              </p>
            )}
            <p>
              Isto <strong>substitui</strong> o que está agora neste navegador ({plural(pets.length, 'animal', 'animais')} e{' '}
              {plural(registros.length, 'registro', 'registros')}). A ação não pode ser desfeita.
            </p>
            {temDados && (
              <button type="button" className="botao botao--pequeno botao--secundario" onClick={exportar} disabled={ocupado}>
                Baixar um backup dos dados atuais antes
              </button>
            )}
          </>
        )}
      </ConfirmDialog>
    </section>
  )
}
