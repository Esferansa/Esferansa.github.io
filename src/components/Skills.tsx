import { FaCode, FaNetworkWired, FaRobot, FaServer } from 'react-icons/fa'
import { skills } from '../portfolio.json'

const icons = [FaServer, FaNetworkWired, FaCode, FaRobot]

function Skills() {
  return (
    <section id="skills">
      <h2>🛠️ Tech Stack &amp; Skills</h2>
      <div className="card-grid">
        {skills.map(({ category, note, items }, index) => {
          const Icon = icons[index]
          return (
            <article key={category} className="card skill-group">
              <h3><Icon aria-hidden="true" />{category}</h3>
              {note && <p className="skill-note">{note}</p>}
              <ul className="skills">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
