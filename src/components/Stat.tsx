import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView'

type Props = { value: number; suffix: string; label: string }

export default function Stat({ value, suffix, label }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>(window.innerHeight * 0.1)
  const [count, setCount] = useState(value)

  // Cuenta de 0 al valor en 4 s la primera vez que se ve
  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 4000, 0), 1)
      setCount(Math.ceil(value * (0.5 - Math.cos(t * Math.PI) / 2)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <div
      ref={ref}
      className="relative my-[54px] overflow-hidden border-white/25 px-5 whitespace-nowrap not-last:border-r max-[1200px]:my-[15px] max-[1200px]:even:border-r-0 max-[600px]:my-0 max-[600px]:border-r-0! max-[600px]:py-[30px] max-[600px]:not-last:after:absolute max-[600px]:not-last:after:bottom-0 max-[600px]:not-last:after:left-1/2 max-[600px]:not-last:after:h-px max-[600px]:not-last:after:w-[250px] max-[600px]:not-last:after:-translate-x-1/2 max-[600px]:not-last:after:bg-white/25"
    >
      <div className="font-sans text-[84px] leading-none font-bold text-white tabular-nums max-[800px]:text-[80px] max-[400px]:text-[78px]">
        {count}
      </div>
      {suffix}
      <h5 className="mt-[18px] mb-[15px] font-sans text-[18px] leading-[1.333] font-semibold text-black max-[800px]:mt-3">
        {label}
      </h5>
    </div>
  )
}
