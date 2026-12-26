import type { ReactNode } from 'react'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import { contact } from '../data'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-12">
      <h5 className="text-brand mb-[15px] font-sans text-[16px] leading-[1.313] font-medium">{title}</h5>
      <p className="mb-[30px]">{children}</p>
    </div>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#151515] bg-[url('/images/contacto-fondo.jpg')] bg-cover bg-center bg-no-repeat pt-[150px] pb-[120px] text-white/50 max-[600px]:pt-[120px] max-[600px]:pb-0"
    >
      <div className="absolute inset-0 bg-[#151515]/80" />
      <span className="bg-brand absolute -top-[102px] left-1/2 -ml-px block h-[204px] w-0.5 max-[600px]:-top-[72px] max-[600px]:h-36" />

      <div className="relative">
        <SectionHeader eyebrow="Contáctenos" title="Podemos ayudarlo con su proyecto!" titleClass="text-white" />

        <Reveal className="relative mx-auto flow-root w-[94%] max-w-[1000px] bg-black/20 py-[60px] font-sans text-[15px] leading-loose font-light text-white/40 max-[1200px]:max-w-[900px] max-[1000px]:max-w-[700px] max-[600px]:w-full max-[600px]:pb-[120px] max-[600px]:text-center">
          <div className="absolute inset-y-0 right-0 w-[35%] bg-[#121212] bg-[url('/images/contacto-oficina.jpg')] bg-cover bg-center max-[1000px]:hidden" />
          <div className="relative w-[35%] px-[50px] max-[1000px]:w-full max-[600px]:px-5 max-[400px]:px-[5px]">
            <h3 className="mb-[66px] font-sans text-[13px] leading-[1.385] font-medium tracking-[1.6px] text-white uppercase max-[1000px]:hidden">
              Información de Contacto
            </h3>

            <Block title="Donde encontrarnos">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Block>

            <Block title="Escríbanos a:">
              {contact.emails.map((email) => (
                <a key={email} href={`mailto:${email}?Subject=Contacto`} className="hover:text-brand block text-[#0087cc] transition-colors duration-300">
                  {email}
                </a>
              ))}
            </Block>

            <Block title="Teléfonos">
              {contact.phones.map((phone) => (
                <span key={phone} className="block">
                  {phone}
                </span>
              ))}
            </Block>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
