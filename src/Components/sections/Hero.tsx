import { SectionWrapper } from '../ui/SectionWrapper'

export function Hero() {
  return (
    <SectionWrapper id="hero" className="bg-neutral-950">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white">Nabeel Siddiqui</h1>
        <p className="text-xl text-neutral-400 mt-4">Full Stack Engineer</p>
        <p className="text-neutral-500 mt-2">Toronto · Open to work</p>
      </div>
    </SectionWrapper>
  )
}