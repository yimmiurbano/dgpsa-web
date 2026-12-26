import { useScrolledPast } from '../hooks/useScrolledPast'
import Brand from './Brand'

export default function Footer() {
  const showTop = useScrolledPast(499)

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

      <div className="mt-[54px] px-5 text-[14px] max-[600px]:pb-1.5">
        <a
          href="https://agencsi.com"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 transition-colors duration-300 hover:text-white"
        >
          Creado por
          {/* El logo original es casi negro: se invierte a blanco para el fondo oscuro */}
          <img
            src="/images/agencsi-logo.svg"
            alt="AGENCSI"
            width={72}
            height={23}
            className="opacity-60 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100"
          />
        </a>
      </div>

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
