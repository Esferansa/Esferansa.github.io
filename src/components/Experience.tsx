import { experience } from '../portfolio.json'
import { DetailList, TechTags } from './ProjectDetails'

function Experience() {
  return (
    <section id="experience">
      <h2>🏆 Work Experience</h2>
      <div className="card-stack">
        {experience.map(({ company, period, role, projects }) => (
          <article className="card" key={company}>
            <header className="card-header">
              <div>
                <h3>{company}</h3>
                <p className="company-role">{role}</p>
              </div>
              <span className="period">{period}</span>
            </header>
            {projects.map(project => (
              <div className="assignment" key={project.name}>
                <h4>{project.name}</h4>
                {'note' in project && <p className="assignment-note">{project.note}</p>}
                {'period' in project && <p className="period">{project.period}</p>}
                <TechTags items={project.techStack} />
                <div className="details">
                  <DetailList items={project.details} />
                </div>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
