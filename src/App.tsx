import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Workflow from './components/Workflow'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Workflow />
      </main>
    </div>
  )
}

export default App
