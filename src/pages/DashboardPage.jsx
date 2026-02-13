export default function DashboardPage() {
  return (
    <section className="page-grid two-up">
      <article className="panel hero-panel">
        <p className="eyebrow">오늘의 포커스</p>
        <h1>집중 블록 2개만 완수하기</h1>
        <p className="subtext">
          오전에는 핵심 작업 90분, 오후에는 마감 작업 90분에만 집중합니다.
          멀티태스킹을 줄이고 중요한 일부터 끝내는 흐름으로 가세요.
        </p>
        <div className="chip-row">
          <span className="chip">집중시간 3h 20m</span>
          <span className="chip">완료 6개</span>
          <span className="chip">미룸 1개</span>
        </div>
      </article>

      <article className="panel metrics">
        <h2>오늘 지표</h2>
        <div className="metric-list">
          <div className="metric-item">
            <span>완료율</span>
            <strong>72%</strong>
          </div>
          <div className="metric-item">
            <span>집중 점수</span>
            <strong>8.4 / 10</strong>
          </div>
          <div className="metric-item">
            <span>에너지 상태</span>
            <strong>좋음</strong>
          </div>
        </div>
      </article>

      <article className="panel">
        <h2>지금 해야 할 일</h2>
        <ul className="clean-list">
          <li><span>기획 문서 1차 정리</span><em>14:00</em></li>
          <li><span>운동 30분</span><em>18:30</em></li>
          <li><span>하루 회고 작성</span><em>22:00</em></li>
        </ul>
      </article>

      <article className="panel">
        <h2>이번 주 루틴 달성률</h2>
        <div className="bar-group">
          <div><span>아침 계획 세우기</span><b style={{ width: '86%' }}></b></div>
          <div><span>딥워크 2세션</span><b style={{ width: '68%' }}></b></div>
          <div><span>운동</span><b style={{ width: '74%' }}></b></div>
          <div><span>취침 전 회고</span><b style={{ width: '81%' }}></b></div>
        </div>
      </article>
    </section>
  );
}
