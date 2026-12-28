import { useState, type DragEvent } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { PHOTO_LIMITS, type usePhotoUpload } from '../../hooks/usePhotoUpload'
import { FieldError } from './FormFields'

/** Selector de fotografías con arrastrar y soltar, y vista previa. */
export default function PhotoUploader({ photos }: { photos: ReturnType<typeof usePhotoUpload> }) {
  const [dragOver, setDragOver] = useState(false)

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    photos.add([...e.dataTransfer.files])
  }

  return (
    <div>
      {!photos.isFull && (
        <label
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border border-dashed px-4 py-6 text-center transition focus-within:border-sky hover:border-sky/70 hover:bg-white/5 ${
            dragOver ? 'border-sky bg-sky/10' : 'border-white/20'
          }`}
        >
          <ImagePlus size={24} className="text-sky" />
          <span className="text-sm text-white/85">Elige o arrastra las fotografías del espacio</span>
          <span className="text-xs text-white/50">
            Hasta {PHOTO_LIMITS.count} fotos · JPG, PNG o WebP · {PHOTO_LIMITS.sizeMB} MB cada una
          </span>
          <input
            type="file"
            multiple
            accept={PHOTO_LIMITS.types.join(',')}
            className="sr-only"
            onChange={(e) => {
              photos.add([...(e.target.files ?? [])])
              e.target.value = '' // permite volver a elegir el mismo archivo
            }}
          />
        </label>
      )}
      <FieldError>{photos.error}</FieldError>
      {photos.items.length > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {photos.items.map((photo) => (
            <li key={photo.id} className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
              <img src={photo.previewUrl} alt={photo.file.name} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => photos.remove(photo.id)}
                aria-label={`Quitar ${photo.file.name}`}
                className="absolute right-1.5 top-1.5 rounded-full bg-black/60 p-1.5 text-white backdrop-blur transition hover:bg-black/80"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
