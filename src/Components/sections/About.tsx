import { SectionWrapper } from '../ui/SectionWrapper'
import { about } from '../../data/about'

export function About() {
  return (
    <SectionWrapper id="about" className="bg-neutral-900">
      <div className="max-w-2xl px-6">
        <h2 className="text-4xl font-bold text-white mb-6">About</h2>
        <p className="text-neutral-300 text-lg leading-relaxed">{about.bio}</p>
        <div className="flex gap-4 mt-8">
          <a href={about.github} target="_blank" rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors">
            GitHub
          </a>
          <a href={about.linkedin} target="_blank" rel="noopener noreferrer"
            className="text-neutral-400 hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${about.email}`}
            className="text-neutral-400 hover:text-white transition-colors">
            Email
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}