import { useEffect, useState } from 'react'

/** true cuando la página terminó de cargar (imágenes y fuentes incluidas). */
export function useLoaded() {
  const [loaded, setLoaded] = useState(() => document.readyState === 'complete')

  useEffect(() => {
    if (loaded) return
    const done = () => setLoaded(true)
    window.addEventListener('load', done)
    // Respaldo: una imagen lenta no debe dejar la pantalla de carga fija
    const timer = window.setTimeout(done, 4000)
    return () => {
      window.removeEventListener('load', done)
      window.clearTimeout(timer)
    }
  }, [loaded])

  return loaded
}
