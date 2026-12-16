import { projects } from '../portfolio.json'
import { DetailList, TechTags } from './ProjectDetails'

function Projects() {
  return (
    <section id="projects">
      <h2>💻 Personal Projects</h2>
      <div className="card-stack">
        {projects.map(project => (
          <article id={project.id} key={project.title} className="card project">
            <header className="card-header">
              <div>
                <h3>{project.title}</h3>
                <TechTags items={project.techStack} />
              </div>
              <div className="project-meta">
                {project.period && <span className="period">{project.period}</span>}
                <span>{project.projectType}</span>
                {project.githubLink && (
                  <a className="github" href={project.githubLink} target="_blank" rel="noopener noreferrer"
                    aria-label={project.title + ' GitHub 저장소 (새 창)'}>
                    GitHub ↗
                  </a>
                )}
              </div>
            </header>
            <div className="details">
              <DetailList items={project.description} />
              {project.sections?.map(({ title, details }) => (
                <div className="project-part" key={title}>
                  <h4>{title}</h4>
                  <DetailList items={details} />
                </div>
              ))}
              {project.caseStudy && (
                <div className="project-part">
                  <h4>{project.caseStudy.title}</h4>
                  <dl className="case">
                    {project.caseStudy.items.map(({ label, text }) => (
                      <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
                    ))}
                  </dl>
                  <a className="section-link" href="#workflow">AI 활용 개발 과정 보기 ↓</a>
                </div>
              )}
              {project.nextSteps && (
                <div className="project-part plan">
                  <h4>향후 계획</h4>
                  <p>{project.nextSteps}</p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
