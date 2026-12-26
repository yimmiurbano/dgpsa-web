import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import { services } from '../data'

export default function Services() {
  return (
    <section id="services" className="relative bg-white pt-[162px] pb-[132px] max-[600px]:pt-[120px]">
      <SectionHeader eyebrow="Lo que hacemos" title="Tenemos todo lo necesario para hacer crecer su negocio" separator="dark" />

      <div className="mx-auto mt-[60px] grid w-[94%] max-w-[1200px] grid-cols-2 max-[1200px]:max-w-[1000px] max-[800px]:mt-[42px] max-[800px]:max-w-[500px] max-[800px]:grid-cols-1 max-[800px]:text-center">
        {services.map((s) => (
          <Reveal
            key={s.title}
            className="mb-[9px] px-5 odd:pr-[50px] even:pl-[50px] max-[1200px]:odd:pr-[30px] max-[1200px]:even:pl-[30px] max-[1000px]:odd:pr-5 max-[1000px]:even:pl-5 max-[800px]:px-[15px]! max-[600px]:px-2.5!"
          >
            <div className="text-brand float-left -mt-1.5 text-[48px] max-[800px]:float-none max-[800px]:mt-0 max-[800px]:text-[45px]">
              <i className="icon" aria-hidden="true">
                {s.icon}
              </i>
            </div>
            <div className="ml-[78px] max-[800px]:ml-0">
              <h3 className="mb-[18px] font-sans text-[30px] leading-[1.3] font-medium text-black max-[1000px]:text-[25px] max-[800px]:text-[30px] max-[600px]:text-[25px]">
                {s.title}
              </h3>
              <p className="mb-[30px]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
