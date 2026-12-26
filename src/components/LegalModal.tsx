import { useEffect, useRef } from 'react'
import { legalUpdated, type LegalDoc } from '../legal'

/** Ventana modal sobre <dialog>: se cierra con Esc, con el botón o al pulsar fuera. */
export default function LegalModal({ doc, onClose }: { doc: LegalDoc; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])

  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      aria-labelledby="legal-titulo"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[85vh] w-[min(720px,92vw)] bg-white p-0 text-left text-[#555] backdrop:bg-black/75"
    >
      <div className="flex max-h-[85vh] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-black/10 px-8 py-5 max-[600px]:px-5">
          <div>
            <h2 id="legal-titulo" className="font-sans text-[22px] leading-snug font-medium text-black">
              {doc.title}
            </h2>
            <p className="font-sans text-[12px] text-[#888]">Actualizado el {legalUpdated}</p>
          </div>
          <button type="button" onClick={close} aria-label="Cerrar" className="hover:text-brand cursor-pointer font-sans text-[28px] leading-none text-black">
            ×
          </button>
        </header>

        <div className="overflow-y-auto px-8 py-6 font-serif text-[15px] leading-relaxed font-normal max-[600px]:px-5">
          {doc.sections.map((section) => (
            <section key={section.heading} className="mb-5 last:mb-0">
              <h3 className="mb-1.5 font-sans text-[15px] font-semibold text-black">{section.heading}</h3>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  )
}
