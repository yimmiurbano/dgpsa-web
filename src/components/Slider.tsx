import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { clients } from '../data'

const STEP = 2
const total = clients.length

function slidesFor(width: number) {
  if (width <= 500) return 2
  if (width <= 800) return 3
  if (width <= 1000) return 4
  if (width <= 1200) return 5
  return 6
}

/** Carrusel infinito: copia los extremos y, al terminar la transición, vuelve a la posición real. */
export default function Slider() {
  const [show, setShow] = useState(() => slidesFor(window.innerWidth))
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const dragStart = useRef<number | null>(null)
  const dragged = useRef(false)

  useEffect(() => {
    const onResize = () => setShow(slidesFor(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const track = [...clients.slice(-show), ...clients, ...clients.slice(0, show)]
  const active = ((index % total) + total) % total

  const go = (next: number) => {
    setAnimate(true)
    setIndex(next)
  }

  // Evita salirse de las copias si se avanza muy rápido
  const move = (delta: number) => {
    if (index < 0 || index >= total) return
    go(index + delta)
  }

  const onTransitionEnd = () => {
    if (index < 0 || index >= total) {
      setAnimate(false)
      setIndex(active)
    }
  }

  const onPointerDown = (e: PointerEvent) => {
    dragStart.current = e.clientX
    dragged.current = false
  }

  const onPointerUp = (e: PointerEvent) => {
    if (dragStart.current === null) return
    const distance = e.clientX - dragStart.current
    dragStart.current = null
    if (Math.abs(distance) > 40) {
      dragged.current = true
      move(distance < 0 ? STEP : -STEP)
    }
  }

  return (
    <>
      <div
        className="cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div
          className={`flex items-start ${animate ? 'transition-transform duration-500' : ''}`}
          style={{ transform: `translate3d(${-((index + show) * 100) / show}%, 0, 0)` }}
          onTransitionEnd={(e) => e.target === e.currentTarget && onTransitionEnd()}
        >
          {track.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="shrink-0 px-7 py-[15px] opacity-55 transition-opacity duration-500 hover:opacity-100"
              style={{ width: `${100 / show}%` }}
            >
              <img src={client.logo} alt={client.name} draggable={false} className="mx-auto block" />
            </div>
          ))}
        </div>
      </div>

      <ul className="absolute top-full left-0 -mt-[60px] flex w-full justify-center">
        {Array.from({ length: Math.ceil(total / STEP) }, (_, i) => (
          <li key={i}>
            <button
              type="button"
              aria-label={`Ir al grupo ${i + 1}`}
              aria-current={Math.floor(active / STEP) === i}
              onClick={() => go(i * STEP)}
              className="group block size-[27px] cursor-pointer p-[9px]"
            >
              <span
                className={`group-hover:bg-brand block size-2.5 rounded-full ${
                  Math.floor(active / STEP) === i ? 'bg-brand' : 'bg-[#959595]'
                }`}
              />
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
