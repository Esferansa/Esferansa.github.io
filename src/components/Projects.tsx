// 1. 프로젝트 데이터의 타입을 정의합니다. (경력 섹션과 통일감을 위해 period 추가)
interface PersonalProject {
  title: string;
  period: string;
  projectType?: string;
  nextSteps?: string;
  techStack: string[];
  description: string[];
  githubLink?: string; 
}

// 개인 프로젝트에서 직접 다룬 기술과 구현 내용을 기록합니다.
const projectData: PersonalProject[] = [
  {
    title: "M5 판매 데이터 기반 SCM 분석 시스템",
    period: "2026.09 - 진행 중",
    projectType: "개인 학습용 프로젝트",
    techStack: ["C#", "ASP.NET Core (.NET 10)", "SQLite", "JavaScript", "HTML / CSS"],
    description: [
      "M5 공개 판매 데이터를 활용해 SCM을 학습하며, 판매·달력·가격 CSV를 SQLite에 적재하는 기능 구현",
      "원본과 DB의 행 수·판매량·가격 합계를 대조하고, SHA-256 원본 변경 감지와 외래 키·무결성 검사 수행",
      "임시 DB에서 검증을 마친 뒤 최종 DB로 반영하고, 동일 원본의 재적재 시 기존 DB를 재사용하도록 구성",
      "매장·상품별 판매 조회 API와 일간·주간·월간 그래프, 요약 통계, 일별 CSV 내보내기 화면 구현",
      "가격 누락은 null로 보존하고, 소규모 CSV로 적재·조회·중복·결측 거부를 확인하는 통합 검증 코드 작성"
    ],
    nextSteps: "수요 예측, 재고 시뮬레이션, 강화학습 기반 발주, 시즌별 생산 계획, LLM 연동으로 단계적 확장 예정 (미구현)"
  },
  {
    title: "우마무스메 실시간 훈련 추천 및 육성 시뮬레이터 검증",
    period: "2026.05 - 진행 중",
    projectType: "개인 개발",
    techStack: ["Python", "PyQt6", "OpenCV", "EasyOCR", "PaddleOCR", "SQLite", "Java"],
    description: [
      "별도 스레드에서 게임 화면을 분석하고, 스탯 상승치·실패율·서포트 카드 정보를 점수화해 추천 훈련을 오버레이로 표시",
      "EasyOCR과 PaddleOCR을 전환할 수 있도록 구성하고, 인식 결과를 캐시해 화면 전환 중 중복 분석을 줄임",
      "턴별 분석 결과를 SQLite에 저장하고, 가중치 변경 전후의 추천을 비교하는 백테스트 도구 구현",
      "실패율 0%와 미판독을 구분하고, 중복 기록과 이전 화면에서 늦게 도착한 응답을 격리하는 검수 로직 구현",
      "합성 데이터 24개 시나리오에서 110행 중 19행을 격리하고, 원문 보존·데이터 무결성·일괄 처리 실패 시 롤백 등 회귀 테스트 8건 통과",
      "URA 육성 시뮬레이터의 외부 제어 시 첫 관측값을 받지 못하는 문제를 재현하고, 반복 실행과 병렬 실행에서 난수 시드가 결과에 미치는 영향 분석"
    ],
    nextSteps: "한국 서버의 실제 플레이 기록과 대조해 시뮬레이터의 정확도를 검증하고, 실행 간 상태와 난수 간섭을 해소한 뒤 강화학습으로 육성 전략을 비교할 예정"
  },
  {
    title: "강화학습 기반 장기(Janggi) AI 엔진 및 파이프라인 구축",
    period: "2026.02 - 2026.05",
    projectType: "개인 학습용 프로젝트",
    techStack: ["Python", "Reinforcement Learning", "Dueling DQN", "CNN"],
    description: [
      "장기 보드 상태를 입력으로 다루는 CNN 기반 상태 인코더와 Dueling DQN 구조를 설계",
      "state.tobytes() 기반 상태 해시 추적과 가상 이동 필터링을 적용해 반복 이동을 다루는 로직 구현",
      "Double DQN과 Minimax 기반 탐색을 조합해 학습·탐색 방식을 실험",
      "초반 기물 이동과 진영 구축을 고려한 보상 규칙을 설계",
      "multiprocessing과 Ray를 활용해 경험 데이터를 병렬로 수집하는 학습 환경 구성"
    ],
    githubLink: "https://github.com/Esferansa/janggi"
  },
  {
    title: "CartPole 강화학습 구현 및 학습 실험",
    period: "2026.01 - 2026.02",
    projectType: "개인 학습용 프로젝트",
    techStack: ["Python", "PyTorch", "Gymnasium", "NumPy", "Matplotlib", "TensorBoard"],
    description: [
      "CartPole 환경에서 DQN, Dueling DQN, NoisyNet, C51을 단계적으로 구현하며 강화학습을 공부한 프로젝트로, ChatGPT의 도움을 받아 코드를 작성하고 개선",
      "최종 C51 학습 코드에 Double DQN 방식의 목표 계산, 우선순위 경험 재생(PER), n-step 보상 누적을 적용",
      "학습 전 무작위 정책과 학습 후 정책의 평균 보상을 평가하고, 보상 그래프·에이전트 실행 화면으로 학습 결과를 확인하는 흐름 구현",
      "TensorBoard로 보상·손실을 기록하고 모델과 옵티마이저 상태를 체크포인트로 저장·불러오는 기능 구현",
      "분포 투영의 확률 보존, n-step 종료 처리, 신경망 기울기와 학습 시 가중치 갱신을 확인하는 테스트 작성"
    ],
    githubLink: "https://github.com/Esferansa/cartpole"
  },
  {
    title: "AI 연동 스마트 할 일(To-Do) 관리 애플리케이션",
    period: "개인 프로젝트",
    techStack: ["React", "Gemini API", "JavaScript"],
    description: [
      "사용자 입력을 바탕으로 할 일을 분할·추천하는 흐름을 설계",
      "React로 할 일 관리 화면과 상태 관리 로직을 구현",
      "Gemini API 응답을 화면에 맞게 가공하는 연동 로직을 구현"
    ]
  }
];

// 3. 화면을 그리는 렌더링 로직 (Experience.tsx와 완벽히 동일한 구조)
function Projects() {
  return (
    <section id="projects" style={{ padding: '40px 20px' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '40px', color: '#1a73e8' }}>
        💻 Personal Projects
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {projectData.map((project, index) => (
          <div key={index} style={{ 
            padding: '30px', 
            borderRadius: '16px', 
            backgroundColor: '#ffffff', 
            border: '1px solid #e8eaed',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
            textAlign: 'left' // 좌측 정렬 통일
          }}>
            
            {/* 프로젝트 타이틀, 기술 스택, 기간 (양쪽 분할 정렬 복구) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', borderBottom: '1px solid #f1f3f4', paddingBottom: '20px' }}>
              
              {/* 좌측: 타이틀 및 기술 스택 */}
              <div style={{ flex: '1 1 280px', minWidth: 0 }}>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1.5rem', color: '#111827', fontWeight: '700' }}>
                  {project.title}
                </h3>
                {/* 기술 스택 태그 */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.techStack.map((tech, tIndex) => (
                    <span key={tIndex} style={{ 
                      padding: '4px 10px', 
                      backgroundColor: '#e8f0fe', 
                      color: '#1a73e8', 
                      borderRadius: '6px', 
                      fontSize: '0.85rem', 
                      fontWeight: '600' 
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 우측: 기간 및 깃허브 링크 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px', minWidth: '130px' }}>
                <span style={{ color: '#80868b', fontSize: '0.95rem', fontWeight: '500' }}>
                  {project.period}
                </span>
                {project.projectType && (
                  <span style={{ color: '#80868b', fontSize: '0.85rem' }}>
                    {project.projectType}
                  </span>
                )}
                {project.githubLink && (
                  <a 
                    href={project.githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                      fontSize: '0.85rem', 
                      color: '#1a73e8', 
                      textDecoration: 'none', 
                      fontWeight: '600',
                      padding: '4px 12px',
                      border: '1px solid #1a73e8',
                      borderRadius: '20px',
                      transition: 'all 0.2s ease',
                      display: 'inline-block'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#1a73e8';
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#1a73e8';
                    }}
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>

            {/* 상세 내용 박스 (Experience의 가독성을 위한 회색 박스 유지) */}
            <div style={{ 
              backgroundColor: '#f8f9fa', 
              borderRadius: '12px', 
              padding: '24px' 
            }}>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: 'none', color: '#3c4043', lineHeight: '1.8' }}>
                {project.description.map((desc, dIndex) => (
                  <li key={dIndex} style={{ 
                    position: 'relative', 
                    paddingLeft: '18px', 
                    marginBottom: '8px',
                    wordBreak: 'keep-all' 
                  }}>
                    <span style={{ position: 'absolute', left: 0, top: '2px', color: '#1a73e8', fontSize: '1.2rem', lineHeight: '1' }}>
                      ·
                    </span>
                    {desc}
                  </li>
                ))}
              </ul>
              {project.nextSteps && (
                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #dadce0' }}>
                  <h4 style={{ margin: '0 0 8px', color: '#5f6368', fontSize: '0.95rem' }}>향후 계획</h4>
                  <p style={{ margin: 0, color: '#5f6368', lineHeight: 1.8, wordBreak: 'keep-all' }}>
                    {project.nextSteps}
                  </p>
                </div>
              )}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
