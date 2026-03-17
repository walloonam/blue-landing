import { useMemo, useState } from 'react';
import { useAppStore } from '../store/AppStore.jsx';
import { hhmmFromMinutes, toISODate } from '../store/utils.js';

function priorityTagClass(priority) {
  if (priority === 'high') return 'high';
  if (priority === 'low') return 'low';
  return 'mid';
}

function priorityLabel(priority) {
  if (priority === 'high') return '높음';
  if (priority === 'low') return '낮음';
  return '중간';
}

export default function TodayPage() {
  const { state, dispatch } = useAppStore();
  const today = toISODate(new Date());
  const [inboxText, setInboxText] = useState('');

  const top3 = useMemo(() => {
    return state.tasks
      .filter((t) => t.top3Rank)
      .slice()
      .sort((a, b) => (a.top3Rank || 99) - (b.top3Rank || 99));
  }, [state.tasks]);

  const inbox = useMemo(() => {
    return state.tasks.filter((t) => t.bucket === 'inbox' && t.status !== 'done');
  }, [state.tasks]);

  const nextBlocks = useMemo(() => {
    return state.blocks
      .filter((b) => b.date === today)
      .slice()
      .sort((a, b) => a.startMin - b.startMin)
      .slice(0, 2);
  }, [state.blocks, today]);

  function addInbox() {
    const title = inboxText.trim();
    if (!title) return;
    dispatch({ type: 'TASK_ADD', title, bucket: 'inbox', priority: 'mid' });
    setInboxText('');
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">실행</p>
            <h1>지금 할 일</h1>
          </div>
          <div className="pill">먼저 볼 것만 표시</div>
        </div>
        <p className="helper">이 화면에서는 결정만 빠르게 합니다. 정리는 할 일 화면에서, 배치는 캘린더에서 진행합니다.</p>

        <div className="top3">
          {[1, 2, 3].map((rank) => {
            const t = top3.find((x) => x.top3Rank === rank);
            if (!t) {
              return (
                <div className="row" key={rank}>
                  <input type="checkbox" disabled />
                  <span className="muted">아직 Top {rank}가 비어 있습니다</span>
                  <b className="tag mid">미정</b>
                  <span className="pill">할 일 화면에서 지정</span>
                </div>
              );
            }
            return (
              <label className="row" key={t.id}>
                <input
                  type="checkbox"
                  checked={t.status === 'done'}
                  onChange={() => dispatch({ type: 'TASK_TOGGLE_DONE', id: t.id })}
                />
                <span>{t.title}</span>
                <b className={`tag ${priorityTagClass(t.priority)}`}>{priorityLabel(t.priority)}</b>
                {t.link ? (
                  <a className="link" href={t.link} target="_blank" rel="noreferrer">
                    링크
                  </a>
                ) : (
                  <span className="pill">Top {rank}</span>
                )}
              </label>
            );
          })}
        </div>

        <div className="divider-h"></div>

        <div className="panel-subhead">
          <h2>다음 블록</h2>
          <p className="muted">오늘 일정 중 바로 이어질 것만 간단히 봅니다.</p>
        </div>

        {nextBlocks.length ? (
          <ul className="clean-list compact">
            {nextBlocks.map((b) => (
              <li key={b.id}>
                <span>{b.title}</span>
                <em>{hhmmFromMinutes(b.startMin)}</em>
              </li>
            ))}
          </ul>
        ) : (
          <p className="helper">오늘 등록된 블록이 없습니다.</p>
        )}

        <details className="disclosure">
          <summary>빠른 인박스</summary>
          <div className="disclosure-body">
            <div className="inbox-row" style={{ marginTop: 0 }}>
              <input
                className="text"
                value={inboxText}
                onChange={(e) => setInboxText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addInbox();
                }}
                placeholder='할 일을 빠르게 입력 (예: "메일 답장")'
              />
              <button className="primary-btn" onClick={addInbox}>
                인박스에 넣기
              </button>
            </div>

            {inbox.length ? (
              <div className="list">
                {inbox.slice(0, 6).map((t) => (
                  <div className="list-row" key={t.id}>
                    <div className="list-main">
                      <strong>{t.title}</strong>
                      <p className="muted">인박스</p>
                    </div>
                    <button
                      className="ghost-btn"
                      onClick={() => dispatch({ type: 'TASK_UPDATE', id: t.id, patch: { bucket: 'today' } })}
                    >
                      오늘 할 일로
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="helper">인박스가 비어 있습니다. 떠오르는 일은 여기부터 짧게 담아두세요.</p>
            )}
          </div>
        </details>
      </article>
    </section>
  );
}
