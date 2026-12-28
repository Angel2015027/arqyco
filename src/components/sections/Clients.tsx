import { CLIENTS, type Client } from '../../data/clients'
import Marquee from '../shared/Marquee'

/** Logo unificado en blanco, sin importar su color original; sin archivo, el nombre. */
function ClientMark({ name, logo }: Client) {
  if (!logo) {
    return <span className="whitespace-nowrap font-display text-2xl font-semibold tracking-tight sm:text-3xl">{name}</span>
  }
  return <img src={logo} alt={name} className="h-9 w-auto max-w-36 object-contain brightness-0 invert sm:h-11 sm:max-w-44" />
}

/** Franja de marcas en movimiento lento y constante. */
export default function Clients() {
  return (
    <section id="clientes" aria-labelledby="clientes-titulo" className="relative scroll-mt-20 py-12">
      <h2 id="clientes-titulo" className="px-4 text-center text-sm text-sky">
        Algunos de nuestros clientes
      </h2>
      <div className="mt-6 border-y border-white/10 bg-white/[0.03] py-7">
        <Marquee duration={40}>
          {CLIENTS.map((client) => (
            <div key={client.id} className="flex h-11 shrink-0 items-center px-8 opacity-75 sm:px-12">
              <ClientMark {...client} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
