import { workflow } from '../portfolio.json'

function Workflow() {
  return (
    <section id="workflow">
      <h2>AI-Assisted Development Workflow</h2>
      <div className="card">
        <h3>개인 프로젝트에서의 AI 활용</h3>
        <p className="workflow-intro">
          Codex CLI와 Herdr로 에이전트의 역할을 나눕니다. 검증 기준은 제가 정하고, 테스트 결과를 바탕으로 통합 여부를 결정합니다.
        </p>
        <ol className="steps">
          {workflow.map(({ title, text }) => (
            <li key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <a className="section-link" href="#umamusume">우마무스메 시뮬레이터 검증 사례 보기 ↑</a>
      </div>
    </section>
  )
}

export default Workflow
