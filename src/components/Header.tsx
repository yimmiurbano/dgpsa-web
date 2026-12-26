import { useEffect, useState } from 'react'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { navLinks } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const opaque = useScrolledPast(150)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('[data-menu]')) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [open])

  return (
    <header className="absolute top-0 z-[500] h-24 w-full max-[600px]:h-[90px]">
      <a href="#home" className="absolute top-1/2 left-10 mt-[4px] block w-20 -translate-y-1/2 max-[600px]:left-[30px]">
        <img src="/images/logo-footer.png" alt="DGP sa" width={80} height={26} />
      </a>

      <button
        type="button"
        data-menu
        aria-expanded={open}
        aria-controls="menu-principal"
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
        className={`text-brand fixed top-6 right-[38px] z-[600] size-[42px] cursor-pointer font-sans text-[13px] leading-[42px] font-medium tracking-[3px] uppercase transition-all duration-500 hover:text-white focus-visible:text-white max-[600px]:right-[25px] ${
          opaque ? 'bg-black' : ''
        }`}
      >
        <span
          className={`absolute top-0 -left-[70px] w-[70px] pl-3 text-left max-[400px]:hidden ${opaque ? 'bg-black' : ''}`}
        >
          Menu
        </span>
        <span className="absolute top-1/2 left-[10px] -mt-px block h-0.5 w-[22px] bg-white before:absolute before:-top-[9px] before:left-0 before:h-full before:w-full before:bg-white after:absolute after:-bottom-[9px] after:left-0 after:h-full after:w-full after:bg-white" />
      </button>

      <nav
        id="menu-principal"
        data-menu
        aria-label="Navegación"
        className={`fixed top-0 right-0 z-[700] h-full w-[280px] overflow-x-hidden overflow-y-auto bg-[#0c0c0c] py-9 pr-[30px] pl-9 font-sans transition-all duration-500 ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setOpen(false)}
          className="absolute top-9 right-[30px] size-[30px] cursor-pointer rounded-[3px] bg-black/30 before:absolute before:top-1/2 before:left-[9px] before:-mt-px before:h-0.5 before:w-3 before:-rotate-45 before:bg-white after:absolute after:top-1/2 after:left-[9px] after:-mt-px after:h-0.5 after:w-3 after:rotate-45 after:bg-white"
        />
        <div
          className={`relative transition-all duration-500 ease-in-out ${
            open ? 'left-0 opacity-100 delay-300' : 'left-[50px] opacity-0'
          }`}
        >
          <h3 className="text-brand mt-[9px] mb-12 text-[11px] leading-normal font-semibold tracking-[2.5px] uppercase">
            Navegación
          </h3>
          <ul className="mt-9 mb-[30px] pb-[18px] text-[18px]">
            {navLinks.map((link) => (
              <li key={link.href} className="leading-[45px]">
                <a href={link.href} onClick={() => setOpen(false)} className="text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
