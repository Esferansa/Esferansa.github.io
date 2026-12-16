# 이택형 포트폴리오

C#/.NET을 주력으로 한 기업 업무시스템 개발·유지보수 경력 12년 5개월과 개인 프로젝트를 소개하는 React·TypeScript 포트폴리오입니다.

## 구성

- **About Me** 기업 업무시스템 전환, 시스템 연동, 데이터 조회 개선, 개인 프로젝트의 AI 활용
- **Tech Stack** 주력 실무, 기타 실무 경험, 개인 프로젝트 및 학습 경험, AI 활용 개발 도구와 방식
- **Work Experience** 회사별 담당 업무와 인쇄 제조 MES/POP 2.0 전환 경험
- **Personal Projects** SCM 판매 분석, 우마무스메 헬퍼와 시뮬레이터 검증, 장기 AI, CartPole, 포트폴리오 사이트
- **AI-Assisted Development Workflow** 개인 프로젝트에서 요구사항을 정하고 구현을 검토한 뒤 테스트 결과로 통합 여부를 결정하는 과정

## 실행

```bash
npm install
npm run dev
```

배포용 정적 파일은 아래 명령으로 생성합니다.

```bash
npm run build
```

소개와 경력, 프로젝트 데이터는 `src/portfolio.json`에서 관리합니다. 배포 시 `npm run deploy`가 빌드 결과를 GitHub Pages의 `gh-pages` 브랜치에 게시합니다.
