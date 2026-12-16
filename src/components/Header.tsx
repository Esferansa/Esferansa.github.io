import { profile } from '../portfolio.json'

function Header() {
  return (
    <header className="sidebar">
      <h1>{profile.name}</h1>
      <p className="role">{profile.role} <strong>{profile.duration}</strong></p>
      <p className="focus">{profile.focus}</p>
      <nav aria-label="포트폴리오 목차">
        <a href="#about" className="nav-link">01. About</a>
        <a href="#skills" className="nav-link">02. Tech Stack</a>
        <a href="#experience" className="nav-link">03. Experience</a>
        <a href="#projects" className="nav-link">04. Projects</a>
        <a href="#workflow" className="nav-link">05. AI Workflow</a>
      </nav>
    </header>
  )
}

export default Header
