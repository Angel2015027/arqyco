/* ──────────────────────────────────────────────────────────────
 * Casos Antes / Después
 *
 * Fotografías: src/assets/antes-despues/<id>/antes.jpg y despues.jpg
 * (también .jpeg, .png, .webp o .avif). Se detectan solas: un caso aparece
 * en cuanto existen sus dos fotos.
 * ────────────────────────────────────────────────────────────── */

/**
 * Cómo se comparan las dos fotos:
 * - landscape / portrait: deslizador; ambas tomas comparten el mismo encuadre.
 * - pair: lado a lado; las tomas tienen ángulos distintos.
 */
export type CaseDisplay = 'landscape' | 'portrait' | 'pair'

interface CaseInfo {
  id: string
  title: string
  /** Tipo de espacio intervenido. */
  space: string
  description: string
  scope: string[]
  display: CaseDisplay
}

export interface TransformationCase extends CaseInfo {
  beforeImage: string
  afterImage: string
}

const PROJECTS: CaseInfo[] = [
  {
    id: 'caso-01',
    title: 'Exhibidores renovados',
    space: 'Tienda de moda',
    description:
      'El uso diario había dejado golpes, manchas y desgaste a la vista. Restauramos el mobiliario, renovamos la pintura y enmarcamos cada nicho con luz, para que la atención vuelva a donde debe estar: tu producto.',
    scope: ['Restauración de metal, madera y melamina', 'Pintura', 'Iluminación perimetral'],
    display: 'landscape',
  },
  {
    id: 'caso-02',
    title: 'Comedor con calidez',
    space: 'Restaurante',
    description:
      'Un buen ambiente también se saborea. Dimos mantenimiento a la madera y recuperamos la luz cálida que realza el mural y acompaña cada mesa, para que tus comensales quieran quedarse.',
    scope: ['Mantenimiento de mobiliario de madera', 'Iluminación cálida de ambiente'],
    display: 'landscape',
  },
  {
    id: 'caso-03',
    title: 'Vitrina que atrae',
    space: 'Fachada en centro comercial',
    description:
      'Tu vitrina es la primera conversación con el cliente. Líneas de luz definen su estructura y le dan presencia desde el pasillo, incluso cuando la tienda está cerrada.',
    scope: ['Iluminación lineal de vitrina', 'Realce de la estructura de exhibición'],
    display: 'landscape',
  },
  {
    id: 'caso-04',
    title: 'Espejo con carácter',
    space: 'Interior de tienda',
    description:
      'Una columna de paso convertida en un punto de encuentro con la marca. Pintura, decoración y una luz suave junto al espejo invitan a detenerse, probar e imaginar.',
    scope: ['Estilización del espacio', 'Pintura y decoración', 'Iluminación de acento'],
    display: 'portrait',
  },
  {
    id: 'caso-05',
    title: 'Escaparate con vida',
    space: 'Tienda de ropa',
    description:
      'La luz correcta cambia cómo se percibe una colección. Dimos mantenimiento y mejoramos la iluminación para que los colores resalten y el escaparate gane profundidad.',
    scope: ['Mantenimiento de iluminación', 'Mejora de la luz ambiental'],
    display: 'portrait',
  },
  {
    id: 'caso-06',
    title: 'Estantería recuperada',
    space: 'Mobiliario de exhibición',
    description:
      'Antes de reemplazar, vale la pena recuperar. Reparamos la estantería y la dejamos firme y lista para volver a exhibir tu mercadería.',
    scope: ['Reparación de estantería', 'Entrega lista para exhibir'],
    display: 'pair',
  },
]

const photos = import.meta.glob<string>(
  '../assets/antes-despues/*/{antes,despues}.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true, query: '?url', import: 'default' },
)

function findPhoto(id: string, moment: 'antes' | 'despues') {
  const path = Object.keys(photos).find((p) => p.includes(`/${id}/${moment}.`))
  return path && photos[path]
}

export const CASES = PROJECTS.flatMap<TransformationCase>((project) => {
  const beforeImage = findPhoto(project.id, 'antes')
  const afterImage = findPhoto(project.id, 'despues')
  return beforeImage && afterImage ? [{ ...project, beforeImage, afterImage }] : []
})
