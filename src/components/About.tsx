import { profile, strengths } from '../portfolio.json'

function About() {
  return (
    <section id="about">
      <h2>💡 About Me</h2>
      <div className="intro">
        <p><strong>{profile.duration} 동안 C#/.NET을 주력으로 기업 업무시스템을 개발하고 유지보수해 왔습니다.</strong></p>
        <p>{profile.summary}</p>
      </div>
      <div className="card-grid">
        {strengths.map(({ title, description }) => (
          <article className="card strength" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About
