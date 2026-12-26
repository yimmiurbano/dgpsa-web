import { useEffect, useRef } from 'react'

const btn =
  'inline-block h-[54px] w-[215px] border-2 border-white px-[30px] text-center font-sans text-[12px] font-medium leading-[50px] tracking-[2.5px] whitespace-nowrap text-white uppercase transition-all duration-500 hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black max-[700px]:block max-[700px]:w-[70%] max-[500px]:w-auto'

export default function Hero({ ready }: { ready: boolean }) {
  const bg = useRef<HTMLDivElement>(null)

  // Parallax: el fondo avanza a una fracción de la velocidad del scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onScroll = () => {
      if (bg.current) bg.current.style.transform = `translate3d(0, ${window.scrollY * 0.8}px, 0)`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center overflow-hidden pb-[156px] min-h-[max(100vh,786px)] max-[500px]:min-h-[max(100vh,642px)] max-[400px]:min-h-[max(100vh,630px)]"
    >
      <div ref={bg} className="absolute inset-0 bg-[url('/images/hero-almacen.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/80 opacity-40" />

      <div
        className={`container-row relative pt-[240px] max-[1500px]:max-w-[1000px] max-[1200px]:max-w-[800px] max-[1000px]:max-w-[680px] max-[1000px]:pt-[210px] max-[1000px]:pr-20 max-[800px]:max-w-[550px] max-[800px]:pr-[70px] max-[700px]:max-w-[490px] max-[500px]:w-[85%] max-[500px]:max-w-none max-[500px]:pt-[150px] max-[500px]:pr-[25px] max-[500px]:text-center max-[400px]:w-full max-[400px]:pt-[162px] ${
          ready ? 'animate-[hero-in_2s_both]' : 'opacity-0'
        }`}
      >
        <h3 className="mb-3 ml-1.5 font-sans text-[16px] leading-[1.25] font-medium tracking-[3px] text-white/50 uppercase max-[800px]:text-[15px]">
          Bienvenido a DICOPE
        </h3>
        <h1 className="mb-[18px] font-sans text-[63px] leading-[1.333] font-medium tracking-[-1px] text-white max-[1500px]:text-[60px] max-[1200px]:text-[55px] max-[1000px]:text-[46px] max-[800px]:text-[40px] max-[600px]:text-[38px] max-[500px]:text-[35px] max-[450px]:text-[33px] max-[400px]:text-[32px]">
          Somos una empresa peruana <br className="max-[1000px]:hidden" />
          dedicada a la distribución <br className="max-[1000px]:hidden" />
          de publicaciones <br className="max-[1000px]:hidden" />
          en el interior del país.
        </h1>

        <div className="flex flex-wrap gap-x-[19px] pt-[60px] max-[700px]:flex-col max-[700px]:items-center max-[700px]:pt-3">
          <a href="#contact" className={`${btn} mt-[15px]`}>
            Contactarse
          </a>
          <a href="#about" className={`${btn} mt-[15px]`}>
            Sobre nosotros
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="before:border-brand absolute right-[95px] bottom-[84px] inline-block pl-[25px] font-sans text-[10px] leading-[30px] font-semibold tracking-[3px] text-white uppercase before:absolute before:top-1/2 before:left-0 before:-mt-1.5 before:size-2 before:rotate-45 before:border-r-2 before:border-b-2 max-[700px]:right-[75px] max-[600px]:bottom-[54px]"
      >
        Bajar
      </a>
      <span className="bg-brand absolute right-[72px] bottom-0 block h-[102px] w-0.5 max-[700px]:right-[55px] max-[600px]:h-[72px]" />
    </section>
  )
}
