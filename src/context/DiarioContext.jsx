import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CHAVE_DIARIO, EVENTO_DIARIO, carregarDiario, normalizarRegistro, salvarDiario, temConteudo } from '../storage/diarioStore.js'
import { novoId } from '../storage/ids.js'

const DiarioContext = createContext(null)

// Registros do Diário (todos os animais), sincronizados com o LocalStorage.
export function DiarioProvider({ children }) {
  const [inicial] = useState(() => carregarDiario())
  const [registros, setRegistros] = useState(inicial.registros)
  const [aviso, setAviso] = useState(inicial.aviso) // null | 'indisponivel' | 'corrompido' | 'parcial'
  const [erroGravacao, setErroGravacao] = useState(false)
  const ref = useRef(registros)

  const aplicar = useCallback((proximos) => {
    ref.current = proximos
    setRegistros(proximos)
    const ok = salvarDiario(proximos)
    setErroGravacao(!ok)
    return ok
  }, [])

  // Recarrega quando outra aba altera os dados ou quando um animal é excluído (limpeza em cascata).
  useEffect(() => {
    const recarregar = () => {
      const { registros: novos } = carregarDiario()
      ref.current = novos
      setRegistros(novos)
    }
    const aoStorage = (e) => { if (e.key === CHAVE_DIARIO) recarregar() }
    window.addEventListener('storage', aoStorage)
    window.addEventListener(EVENTO_DIARIO, recarregar)
    return () => {
      window.removeEventListener('storage', aoStorage)
      window.removeEventListener(EVENTO_DIARIO, recarregar)
    }
  }, [])

  // Devolve { ok, registro } ou { ok:false, motivo: 'duplicado' | 'vazio' | 'invalido' | 'gravacao', existente? }.
  const salvarRegistro = useCallback((dados) => {
    const atual = ref.current
    const existente = dados.id ? atual.find((r) => r.id === dados.id) : null
    const duplicado = atual.find((r) => r.petId === dados.petId && r.data === dados.data && r.id !== existente?.id)
    if (duplicado) return { ok: false, motivo: 'duplicado', existente: duplicado }
    const agora = new Date().toISOString()
    const registro = normalizarRegistro({
      ...existente,
      ...dados,
      id: existente?.id ?? novoId(),
      criadoEm: existente?.criadoEm ?? agora,
      atualizadoEm: agora,
    })
    if (!registro) return { ok: false, motivo: 'invalido' }
    if (!temConteudo(registro)) return { ok: false, motivo: 'vazio' }
    const proximos = existente ? atual.map((r) => (r.id === registro.id ? registro : r)) : [...atual, registro]
    const ok = aplicar(proximos)
    return ok ? { ok, registro } : { ok, registro, motivo: 'gravacao' }
  }, [aplicar])

  // Relê tudo do armazenamento (usado depois de restaurar um backup).
  const recarregar = useCallback(() => {
    const r = carregarDiario()
    ref.current = r.registros
    setRegistros(r.registros)
    setAviso(r.aviso)
    setErroGravacao(false)
  }, [])

  const excluirRegistro = useCallback((id) => aplicar(ref.current.filter((r) => r.id !== id)), [aplicar])

  const valor = useMemo(() => ({
    registros,
    aviso,
    fecharAviso: () => setAviso(null),
    erroGravacao,
    salvarRegistro,
    excluirRegistro,
    recarregar,
  }), [registros, aviso, erroGravacao, salvarRegistro, excluirRegistro, recarregar])

  return <DiarioContext.Provider value={valor}>{children}</DiarioContext.Provider>
}

export function useDiario() {
  const ctx = useContext(DiarioContext)
  if (!ctx) throw new Error('useDiario deve ser usado dentro de DiarioProvider')
  return ctx
}
