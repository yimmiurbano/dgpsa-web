import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import { allies } from '../data'

export default function Clients() {
  return (
    <section id="clients" className="relative bg-[#e6e6e6] pt-[162px] pb-[168px] max-[600px]:pt-[120px]">
      <SectionHeader eyebrow="Nuestros Aliados" title="Marcas que nos acompañan a llevar cada colección a todo el Perú" />
      <Reveal className="container-row mt-9 flex flex-wrap justify-center gap-8 max-[600px]:gap-5">
        {allies.map((ally) => (
          <a
            key={ally.name}
            href={ally.url}
            target="_blank"
            rel="noreferrer"
            className="flex size-[130px] items-center justify-center bg-[#f4f4f4] p-3 opacity-70 transition-opacity duration-500 hover:opacity-100 focus-visible:opacity-100 max-[500px]:size-[110px] max-[500px]:p-2.5"
          >
            <img src={ally.logo} alt={ally.name} className="w-full" />
          </a>
        ))}
      </Reveal>
    </section>
  )
}
