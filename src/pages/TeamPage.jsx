const reflections = [
  ['잘한 점', '핵심 작업을 오전에 끝낸 덕분에 오후 여유가 생김'],
  ['아쉬운 점', '알림 확인이 잦아 집중이 자주 끊김'],
  ['개선할 점', '집중 시간에는 휴대폰을 다른 방에 두기'],
  ['내일 한 가지', '오전 9시부터 90분 딥워크 시작']
];

export default function TeamPage() {
  return (
    <section className="page-grid two-up">
      <article className="panel">
        <h1>회고 노트</h1>
        <div className="member-list">
          {reflections.map((item) => (
            <div className="member-item" key={item[0]}>
              <div className="avatar" aria-hidden="true"></div>
              <div>
                <strong>{item[0]}</strong>
                <p>{item[1]}</p>
              </div>
              <em>기록</em>
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <h2>감정/에너지 메모</h2>
        <div className="notes">
          <p>오전 집중도 좋음. 방해 요소 거의 없음.</p>
          <p>점심 이후 에너지 하락. 가벼운 산책 필요.</p>
          <p>저녁에는 단순 반복 작업 위주로 배치.</p>
        </div>
      </article>
    </section>
  );
}
