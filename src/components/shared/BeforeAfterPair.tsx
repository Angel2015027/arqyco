import PhotoLabel from './PhotoLabel'

interface BeforeAfterPairProps {
  beforeImage: string
  afterImage: string
  alt: string
}

/** Antes y después lado a lado, para tomas que no comparten encuadre. */
export default function BeforeAfterPair({ beforeImage, afterImage, alt }: BeforeAfterPairProps) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      {[
        { label: 'Antes', src: beforeImage },
        { label: 'Después', src: afterImage },
      ].map(({ label, src }) => (
        <figure key={label} className="relative aspect-[3/4] overflow-hidden rounded-3xl">
          <img src={src} alt={`${alt} — ${label.toLowerCase()}`} className="h-full w-full object-cover" />
          <PhotoLabel>{label}</PhotoLabel>
        </figure>
      ))}
    </div>
  )
}
