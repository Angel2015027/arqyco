/* ──────────────────────────────────────────────────────────────
 * Marcas de la franja de clientes
 *
 * Logos: src/assets/clientes/<id>.svg (o .png / .webp), con fondo
 * transparente. Se detectan solos; sin archivo se muestra el nombre.
 * ────────────────────────────────────────────────────────────── */

export interface Client {
  id: string
  name: string
  logo?: string
}

const BRANDS = [
  { id: 'gap', name: 'Gap' },
  { id: 'mango', name: 'Mango' },
  { id: 'springfield', name: 'Springfield' },
  { id: 'old-navy', name: 'Old Navy' },
  { id: 'pf-changs', name: "P.F. Chang's" },
  { id: 'banana-republic', name: 'Banana Republic' },
]

const logos = import.meta.glob<string>('../assets/clientes/*.{svg,png,webp,SVG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const CLIENTS: Client[] = BRANDS.map((brand) => {
  const path = Object.keys(logos).find((p) => p.includes(`/${brand.id}.`))
  return { ...brand, logo: path && logos[path] }
})
