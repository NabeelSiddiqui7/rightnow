import { SectionWrapper } from '../ui/SectionWrapper'
import { experience } from '../../data/experience'

export function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-neutral-950">
      <div className="max-w-3xl w-full px-6 overflow-y-auto max-h-screen py-20">
        <h2 className="text-4xl font-bold text-white mb-10">Experience</h2>
        <div className="space-y-12">
          {experience.map((job) => (
            <div key={job.company}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                  <p className="text-neutral-400">{job.company} · {job.location}</p>
                </div>
                <span className="text-neutral-500 text-sm whitespace-nowrap ml-4">{job.period}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {job.bullets.map((bullet, i) => (
                  <li key={i} className="text-neutral-300 text-sm flex gap-2">
                    <span className="text-neutral-600 mt-0.5">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}