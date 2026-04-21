import { SectionWrapper } from '../ui/SectionWrapper'
import { skills } from '../../data/skills'

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-neutral-900">
      <div className="max-w-2xl w-full px-6">
        <h2 className="text-4xl font-bold text-white mb-10">Skills</h2>
        <div className="space-y-6">
          {skills.map((category) => (
            <div key={category.name}>
              <h3 className="text-neutral-500 text-xs uppercase tracking-wider mb-3">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-neutral-800 text-neutral-200 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}