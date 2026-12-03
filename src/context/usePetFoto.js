import { useEffect, useState } from 'react'
import { obterFoto } from '../storage/fotoStore.js'

// Devolve uma URL temporária da foto do animal (ou null). Recarrega quando a foto muda.
export default function usePetFoto(pet) {
  const [url, setUrl] = useState(null)
  const id = pet?.id
  const versao = pet?.fotoAtualizadaEm
  useEffect(() => {
    setUrl(null)
    if (!id || !versao) return undefined
    let cancelado = false
    let objeto = null
    obterFoto(id)
      .then((blob) => {
        if (cancelado || !blob) return
        objeto = URL.createObjectURL(blob)
        setUrl(objeto)
      })
      .catch(() => {})
    return () => {
      cancelado = true
      if (objeto) URL.revokeObjectURL(objeto)
    }
  }, [id, versao])
  return url
}
