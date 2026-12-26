import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Stat from './Stat'
import { stats } from '../data'

export default function About() {
  return (
    <section id="about" className="bg-brand relative pt-[162px] pb-[90px] text-[#010507] max-[600px]:pt-[120px]">
      <SectionHeader
        eyebrow="Bienvenido"
        title="Nosotros somos DICOPE"
        eyebrowClass="text-black"
        titleClass="display-1 text-white"
        separator="light"
      />

      <Reveal className="container-row max-w-[1024px]! text-center text-[24px] leading-[1.75] max-[1200px]:max-w-[940px]! max-[1200px]:text-[22px] max-[800px]:max-w-[600px]! max-[800px]:text-[20px] max-[600px]:text-[19px] max-[400px]:text-[18px]">
        <p className="mb-[30px]">
          Una empresa con más de cuarenta años de experiencia en la distribución de publicaciones en quioscos de
          revistas. Líderes en el mercado desde hace años, representamos a los principales editores mundiales de
          coleccionables, libros y publicaciones en general.
        </p>
      </Reveal>

      <Reveal className="mx-auto grid w-[94%] max-w-[1200px] grid-cols-4 text-center max-[1200px]:max-w-[800px] max-[1200px]:grid-cols-2 max-[1200px]:pt-[30px] max-[1200px]:pb-[39px] max-[600px]:grid-cols-1 max-[600px]:pt-0">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </Reveal>

      <span className="absolute top-0 right-[72px] block h-[102px] w-0.5 bg-white max-[700px]:right-[55px] max-[600px]:h-[72px]" />
    </section>
  )
}
