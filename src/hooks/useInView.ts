import { useEffect, useRef, useState } from 'react'

/** Se activa una sola vez, cuando el elemento asoma `offset` px sobre el borde inferior. */
export function useInView<T extends HTMLElement>(offset: number) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight - offset) setInView(true)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [inView, offset])

  return { ref, inView }
}
