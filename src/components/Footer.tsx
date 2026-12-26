import { useScrolledPast } from '../hooks/useScrolledPast'

export default function Footer() {
  const showTop = useScrolledPast(499)

  return (
    <footer className="bg-ink pt-[90px] pb-[60px] text-center font-sans text-[15px] leading-loose font-light text-white/30">
      <div className="mx-auto w-[94%] max-w-[980px] text-left max-[800px]:max-w-[600px] max-[600px]:text-center">
        <div className="w-1/2 pr-10 pl-5 max-[800px]:w-full max-[800px]:px-[15px]">
          <img src="/images/logo-footer.png" alt="DGP sa" width={85} height={28} className="-mt-1.5 mb-9 max-[600px]:mx-auto" />
          Una empresa argentina dedicada a la distribución de publicaciones en el interior del país.
        </div>
      </div>

      <div className="mt-[54px] px-5 text-[14px] max-[600px]:pb-1.5">
        <span className="inline-block after:pr-2.5 after:pl-3 after:text-white/5 after:content-['|'] max-[600px]:block max-[600px]:after:hidden">
          © Copyright DGPsa 2020
        </span>
        <span className="inline-block max-[600px]:block">
          Site Template by{' '}
          <a href="https://www.colorlib.com/" target="_blank" rel="noreferrer" className="hover:text-brand text-white transition-colors duration-300">
            Colorlib
          </a>
        </span>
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
