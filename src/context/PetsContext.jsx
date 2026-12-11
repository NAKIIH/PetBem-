import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CHAVE, carregar, normalizarPet, salvar } from '../storage/petStore.js'
import { removerFoto, salvarFoto } from '../storage/fotoStore.js'
import { novoId } from '../storage/ids.js'
import { removerRegistrosDoPet } from '../storage/diarioStore.js'

const PetsContext = createContext(null)

// Estado global dos animais e do animal ativo, sempre sincronizado com o LocalStorage.
export function PetsProvider({ children }) {
  const [inicial] = useState(() => carregar())
  const [estado, setEstado] = useState(inicial.dados)
  const [aviso, setAviso] = useState(inicial.aviso) // null | 'indisponivel' | 'corrompido' | 'parcial'
  const [erroGravacao, setErroGravacao] = useState(false)
  const estadoRef = useRef(estado)

  const aplicar = useCallback((proximo) => {
    estadoRef.current = proximo
    setEstado(proximo)
    const ok = salvar(proximo)
    setErroGravacao(!ok)
    return ok
  }, [])

  // Se os dados mudarem em outra aba, recarrega para não sobrescrever com informação antiga.
  useEffect(() => {
    const aoMudar = (e) => {
      if (e.key !== CHAVE) return
      const { dados } = carregar()
      estadoRef.current = dados
      setEstado(dados)
    }
    window.addEventListener('storage', aoMudar)
    return () => window.removeEventListener('storage', aoMudar)
  }, [])

  // Relê tudo do armazenamento (usado depois de restaurar um backup).
  const recarregar = useCallback(() => {
    const r = carregar()
    estadoRef.current = r.dados
    setEstado(r.dados)
    setAviso(r.aviso)
    setErroGravacao(false)
  }, [])

  // foto: undefined = não mexe, null = remove, Blob = nova foto.
  const salvarPet = useCallback(async (dados, foto) => {
    const atual = estadoRef.current
    const existente = dados.id ? atual.pets.find((p) => p.id === dados.id) : null
    const id = existente ? existente.id : novoId()
    let fotoAtualizadaEm = existente?.fotoAtualizadaEm ?? null
    let fotoErro = false
    if (foto === null && fotoAtualizadaEm) {
      try { await removerFoto(id) } catch { fotoErro = true }
      fotoAtualizadaEm = null
    } else if (foto instanceof Blob) {
      try {
        await salvarFoto(id, foto)
        fotoAtualizadaEm = Date.now()
      } catch {
        fotoErro = true
      }
    }
    const pet = normalizarPet({ ...existente, ...dados, id, fotoAtualizadaEm, criadoEm: existente?.criadoEm })
    if (!pet) return { ok: false, fotoErro }
    const base = estadoRef.current
    const pets = existente ? base.pets.map((p) => (p.id === id ? pet : p)) : [...base.pets, pet]
    const ok = aplicar({ pets, activePetId: existente ? base.activePetId : id })
    return { ok, fotoErro, pet }
  }, [aplicar])

  // Para edições pontuais (vacinas, comportamento, observações).
  const atualizarPet = useCallback((id, mudancas) => {
    const base = estadoRef.current
    const pets = base.pets.map((p) => (p.id === id ? normalizarPet({ ...p, ...mudancas }) ?? p : p))
    return aplicar({ ...base, pets })
  }, [aplicar])

  const definirAtivo = useCallback((id) => {
    const base = estadoRef.current
    if (!base.pets.some((p) => p.id === id)) return false
    return aplicar({ ...base, activePetId: id })
  }, [aplicar])

  const excluirPet = useCallback(async (id) => {
    try { await removerFoto(id) } catch { /* foto inexistente ou IndexedDB indisponível */ }
    removerRegistrosDoPet(id) // exclusão em cascata dos registros do Diário
    const base = estadoRef.current
    const pets = base.pets.filter((p) => p.id !== id)
    const activePetId = base.activePetId === id ? pets[0]?.id ?? null : base.activePetId
    return aplicar({ pets, activePetId })
  }, [aplicar])

  const valor = useMemo(() => ({
    pets: estado.pets,
    activePetId: estado.activePetId,
    activePet: estado.pets.find((p) => p.id === estado.activePetId) ?? null,
    aviso,
    fecharAviso: () => setAviso(null),
    erroGravacao,
    salvarPet,
    atualizarPet,
    definirAtivo,
    excluirPet,
    recarregar,
  }), [estado, aviso, erroGravacao, salvarPet, atualizarPet, definirAtivo, excluirPet, recarregar])

  return <PetsContext.Provider value={valor}>{children}</PetsContext.Provider>
}

export function usePets() {
  const ctx = useContext(PetsContext)
  if (!ctx) throw new Error('usePets deve ser usado dentro de PetsProvider')
  return ctx
}
