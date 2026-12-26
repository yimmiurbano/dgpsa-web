const delays = ['-0.2s', '-0.4s', '-0.6s', '-0.4s', '-0.2s']

export default function Preloader({ hidden }: { hidden: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[800] flex items-center justify-center bg-[#050505] transition-[opacity,visibility] delay-300 duration-500 ${
        hidden ? 'invisible opacity-0' : ''
      }`}
    >
      {delays.map((delay, i) => (
        <span
          key={i}
          className="bg-brand m-0.5 inline-block h-[35px] w-1 rounded-sm"
          style={{ animation: `line-pulse 0.9s ${delay} infinite cubic-bezier(0.85,0.25,0.37,0.85)` }}
        />
      ))}
    </div>
  )
}
