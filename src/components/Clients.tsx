import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Slider from './Slider'

export default function Clients() {
  return (
    <section id="clients" className="relative bg-[#e6e6e6] pt-[162px] pb-[168px] max-[600px]:pt-[120px]">
      <SectionHeader eyebrow="Nuestros Clientes" title="Algunos de los Editores que nos confían sus productos" />
      <Reveal className="container-row relative mt-9 pb-[90px] text-center">
        <Slider />
      </Reveal>
    </section>
  )
}
