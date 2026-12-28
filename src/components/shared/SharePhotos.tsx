import { Share2 } from 'lucide-react'
import type { Photo } from '../../hooks/usePhotoUpload'
import { BRAND } from '../../data/content'

/**
 * Un enlace de WhatsApp no puede llevar archivos. Donde el dispositivo lo
 * permite se ofrece el menú nativo para compartir; si no, se indica adjuntarlas.
 */
export default function SharePhotos({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null
  const files = photos.map((p) => p.file)
  const canShare = navigator.canShare?.({ files }) ?? false

  const share = () =>
    navigator.share({ files }).catch((error: unknown) => {
      // Cerrar el menú sin compartir no es un error
      if (!(error instanceof DOMException && error.name === 'AbortError')) console.error(error)
    })

  return (
    <div className="mt-4 rounded-2xl border border-sky/30 bg-sky/10 p-4 text-sm text-white/80">
      <p>
        Falta un paso: adjunta tus fotografías ({photos.length}) en el chat con {BRAND.phoneDisplay} o en el correo.
      </p>
      {canShare && (
        <button type="button" onClick={share} className="mt-3 inline-flex items-center gap-2 rounded-full bg-sky px-4 py-2 font-semibold text-navy">
          <Share2 size={16} /> Compartir fotografías
        </button>
      )}
    </div>
  )
}
