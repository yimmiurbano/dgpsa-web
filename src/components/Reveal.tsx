import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Aparición "fade-up" al hacer scroll (desactivada en móvil, como el original). */
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(100)

  return (
    <div
      ref={ref}
      className={`${className} transition-[opacity,translate] delay-300 duration-[600ms] ease-[cubic-bezier(0.47,0,0.745,0.715)] motion-reduce:transition-none ${
        inView ? '' : 'md:translate-y-[100px] md:opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
    >
      {children}
    </div>
  )
}
