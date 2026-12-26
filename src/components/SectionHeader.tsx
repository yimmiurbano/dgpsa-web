import Reveal from './Reveal'

type Props = {
  eyebrow?: string
  title: string
  eyebrowClass?: string
  titleClass?: string
  separator?: 'light' | 'dark'
}

export default function SectionHeader({ eyebrow, title, eyebrowClass = 'text-brand', titleClass = 'text-black', separator }: Props) {
  const display1 = titleClass.includes('display-1')

  return (
    <Reveal
      className={`container-row relative mb-9 flow-root text-center max-[1200px]:max-w-[800px] max-[900px]:max-w-[700px] min-[1201px]:max-w-[960px] ${
        separator
          ? `pb-[21px] before:absolute before:bottom-0 before:left-1/2 before:h-px before:w-[550px] before:-translate-x-1/2 max-[800px]:before:w-[400px] max-[600px]:pb-0 max-[600px]:before:w-[250px] ${
              separator === 'light' ? 'before:bg-white/25' : 'before:bg-black/10'
            }`
          : ''
      }`}
    >
      {eyebrow && (
        <h3
          className={`font-sans text-[17px] leading-[1.333] font-bold tracking-[2.5px] uppercase max-[600px]:text-[15px] ${eyebrowClass}`}
        >
          {eyebrow}
        </h3>
      )}
      <h2
        className={`mb-[18px] font-sans leading-[1.25] font-medium tracking-[-1px] ${
          display1
            ? 'text-[78px] max-[1200px]:text-[72px] max-[800px]:text-[65px] max-[600px]:text-[50px] max-[400px]:text-[42px]'
            : 'mt-1.5 text-[52px] max-[1200px]:text-[44px] max-[800px]:text-[40px] max-[600px]:text-[33px] max-[400px]:text-[30px]'
        } ${titleClass}`}
      >
        {title}
      </h2>
    </Reveal>
  )
}
