const goals = [
  ['3월 목표', '앱 1차 완성', '64%'],
  ['건강 목표', '주 4회 운동', '75%'],
  ['학습 목표', 'React 심화 학습', '42%'],
  ['재정 목표', '소비 기록 100%', '88%']
];

export default function ProjectsPage() {
  return (
    <section className="page-grid two-up">
      <article className="panel">
        <h1>목표 관리</h1>
        <div className="project-grid">
          {goals.map((goal) => (
            <div className="project-card" key={goal[0]}>
              <p>{goal[0]}</p>
              <h3>{goal[1]}</h3>
              <strong>{goal[2]}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <h2>마일스톤</h2>
        <ul className="timeline">
          <li><span>3/10</span><p>기능 목록 확정</p></li>
          <li><span>3/15</span><p>핵심 화면 구현 완료</p></li>
          <li><span>3/22</span><p>사용 흐름 점검</p></li>
          <li><span>3/29</span><p>월간 회고 및 다음 목표 설정</p></li>
        </ul>
      </article>
    </section>
  );
}
