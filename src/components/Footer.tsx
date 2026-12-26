import { useState } from 'react'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { legalDocs, type LegalDoc } from '../legal'
import Brand from './Brand'
import LegalModal from './LegalModal'

export default function Footer() {
  const showTop = useScrolledPast(499)
  const [legal, setLegal] = useState<LegalDoc | null>(null)

  return (
    <footer className="bg-ink pt-[90px] pb-[60px] text-center font-sans text-[15px] leading-loose font-light text-white/30">
      <div className="mx-auto flex w-[94%] max-w-[980px] items-center justify-between gap-10 px-5 text-left max-[800px]:max-w-[600px] max-[600px]:flex-col max-[600px]:text-center">
        <div className="max-w-[440px]">
          <Brand className="mb-6 block" />
          Una empresa peruana dedicada a la distribución de publicaciones en el interior del país.
        </div>

        <a
          href="https://www.tucoleccion.pe/"
          target="_blank"
          rel="noreferrer"
          className="group block shrink-0 text-center transition-colors duration-300 hover:text-white/60"
        >
          <img src="/images/logo-tucoleccion.png" alt="Tu Colección.pe" width={110} height={70} className="mx-auto mb-2" />
          <span className="group-hover:text-brand text-white transition-colors">Tucoleccion.pe</span> es una marca de DICOPE
        </a>
      </div>

      <div className="mx-auto mt-[54px] w-[94%] max-w-[980px] px-5 text-[13px] text-white/45 max-[800px]:max-w-[600px]">
        <div className="flex items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 py-5 max-[700px]:flex-col max-[700px]:text-center">
          <p>Todos los derechos reservados por DICOPE.COM.PE</p>
          <p className="flex shrink-0 items-center gap-2">
            Desarrollado por
          <a href="https://agencsi.com" target="_blank" rel="noreferrer" className="group inline-block">
            {/* El logo original es casi negro: se invierte a blanco para el fondo oscuro */}
            <img
              src="/images/agencsi-logo.svg"
              alt="AGENCSI"
              width={72}
              height={23}
              className="opacity-60 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100"
            />
          </a>
          </p>
        </div>

        <nav aria-label="Términos legales" className="border-t border-white/10 pt-4">
          <ul className="flex flex-wrap items-center justify-center gap-y-1">
            {legalDocs.map((doc) => (
              <li key={doc.id} className="border-white/15 px-3 not-first:border-l">
                <button type="button" onClick={() => setLegal(doc)} className="hover:text-brand cursor-pointer transition-colors duration-300">
                  {doc.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {legal && <LegalModal doc={legal} onClose={() => setLegal(null)} />}

      <a
        href="#home"
        title="Al inicio"
        aria-label="Al inicio"
        className={`fixed right-[30px] bottom-[30px] z-[600] block size-[60px] bg-black text-center text-[18px] leading-[60px] text-white/50 transition-all duration-300 hover:text-white max-[600px]:right-0 max-[600px]:bottom-0 ${
          showTop ? '' : 'invisible opacity-0'
        }`}
      >
        <i className="icon" aria-hidden="true">
          {'\ue906'}
        </i>
      </a>
    </footer>
  )
}
