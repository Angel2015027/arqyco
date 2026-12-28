import { useEffect, useRef, useState } from 'react'

export const PHOTO_LIMITS = {
  count: 6,
  sizeMB: 10,
  types: ['image/jpeg', 'image/png', 'image/webp'],
}

export interface Photo {
  id: string
  file: File
  previewUrl: string
}

const isValid = (file: File) =>
  PHOTO_LIMITS.types.includes(file.type) && file.size <= PHOTO_LIMITS.sizeMB * 1024 * 1024

const release = (photos: Photo[]) => photos.forEach((p) => URL.revokeObjectURL(p.previewUrl))

/** Selección local de fotografías con vista previa; no las sube a ningún servidor. */
export function usePhotoUpload() {
  const [items, setItems] = useState<Photo[]>([])
  const [error, setError] = useState('')

  // Libera las vistas previas pendientes al desmontar
  const latest = useRef(items)
  useEffect(() => {
    latest.current = items
  }, [items])
  useEffect(() => () => release(latest.current), [])

  const add = (files: File[]) => {
    const accepted = files.filter(isValid).slice(0, PHOTO_LIMITS.count - items.length)
    const rejected = files.length - accepted.length
    setError(
      rejected > 0
        ? `No se agregaron ${rejected} archivo(s): máximo ${PHOTO_LIMITS.count} fotos JPG, PNG o WebP de hasta ${PHOTO_LIMITS.sizeMB} MB.`
        : '',
    )
    setItems([
      ...items,
      ...accepted.map((file, i) => ({
        id: `${Date.now()}-${i}`,
        file,
        previewUrl: URL.createObjectURL(file),
      })),
    ])
  }

  const remove = (id: string) => {
    release(items.filter((p) => p.id === id))
    setItems(items.filter((p) => p.id !== id))
    setError('')
  }

  const clear = () => {
    release(items)
    setItems([])
    setError('')
  }

  return { items, error, add, remove, clear, isFull: items.length >= PHOTO_LIMITS.count }
}
