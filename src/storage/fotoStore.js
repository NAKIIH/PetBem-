// Fotos dos animais em IndexedDB (Blob por ID do animal). Sem dependências.
const NOME_BD = 'petbem-fotos'
const LOJA = 'fotos'
const LADO_MAX = 480

function abrir() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB indisponível'))
    const req = indexedDB.open(NOME_BD, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(LOJA)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function executar(modo, fn) {
  const bd = await abrir()
  try {
    return await new Promise((resolve, reject) => {
      const tx = bd.transaction(LOJA, modo)
      const req = fn(tx.objectStore(LOJA))
      tx.oncomplete = () => resolve(req?.result)
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    bd.close()
  }
}

export const salvarFoto = (petId, blob) => executar('readwrite', (l) => l.put(blob, petId))
export const obterFoto = (petId) => executar('readonly', (l) => l.get(petId))
export const removerFoto = (petId) => executar('readwrite', (l) => l.delete(petId))
export const listarIdsFotos = () => executar('readonly', (l) => l.getAllKeys())

// Reduz a imagem escolhida (lado maior = 480px) e converte para JPEG antes de guardar.
export async function prepararFoto(arquivo) {
  if (!arquivo || !arquivo.type.startsWith('image/')) throw new Error('Escolha um arquivo de imagem.')
  const bitmap = await createImageBitmap(arquivo)
  const escala = Math.min(1, LADO_MAX / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * escala)
  canvas.height = Math.round(bitmap.height * escala)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#FFFAF4'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close?.()
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
  if (!blob) throw new Error('Não foi possível processar a imagem.')
  return blob
}
