import { useMemo, useState } from 'react';
import { useAppStore } from '../store/AppStore.jsx';
import { addDays, hhmmFromMinutes, startOfWeekISO, toISODate } from '../store/utils.js';

const DAY_LABELS = ['월', '화', '수', '목', '금'];

function kindToClass(kind) {
  if (kind === 'focus') return 'focus';
  if (kind === 'meeting') return 'meeting';
  return 'task';
}

export default function CalendarPage() {
  const { state, dispatch } = useAppStore();
  const [selectedTaskId, setSelectedTaskId] = useState(state.tasks.find((t) => t.status !== 'done')?.id || '');
  const monday = startOfWeekISO(new Date());
  const days = DAY_LABELS.map((label, idx) => ({ label, date: toISODate(addDays(monday, idx)) }));

  const blocksByDate = useMemo(() => {
    const map = {};
    for (const d of days) map[d.date] = [];
    for (const b of state.blocks) if (map[b.date]) map[b.date].push(b);
    for (const k of Object.keys(map)) map[k].sort((a, b) => a.startMin - b.startMin);
    return map;
  }, [state.blocks, days]);

  const taskCandidates = useMemo(() => {
    return state.tasks.filter((t) => t.status !== 'done' && (t.bucket === 'today' || t.bucket === 'week' || t.bucket === 'inbox'));
  }, [state.tasks]);

  function addBlockForSelected(date) {
    const t = state.tasks.find((x) => x.id === selectedTaskId);
    if (!t) return;
    dispatch({
      type: 'BLOCK_ADD',
      date,
      startMin: 14 * 60,
      durationMin: t.estimateMin || state.settings.defaultFocusMin,
      kind: 'task',
      title: t.title,
      taskId: t.id
    });
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">캘린더</p>
            <h1>주간 블록</h1>
          </div>
          <button
            className="primary-btn"
            onClick={() =>
              dispatch({
                type: 'BLOCK_ADD',
                date: toISODate(new Date()),
                startMin: 9 * 60,
                durationMin: state.settings.defaultFocusMin,
                kind: 'focus',
                title: '집중 블록'
              })
            }
          >
            집중 블록
          </button>
        </div>

        <div className="week">
          {days.map((d) => (
            <div className="daycol" key={d.date}>
              <div className="dayhead">{d.label}</div>
              {(blocksByDate[d.date] || []).slice(0, 4).map((b) => (
                <div className={`block ${kindToClass(b.kind)}`} key={b.id} title={`${hhmmFromMinutes(b.startMin)} (${b.durationMin}m)`}>
                  {hhmmFromMinutes(b.startMin)} · {b.title}
                </div>
              ))}
              {blocksByDate[d.date]?.length > 4 ? <div className="pill">+{blocksByDate[d.date].length - 4}</div> : null}
            </div>
          ))}
        </div>

        <details className="disclosure">
          <summary>블록 만들기(접기)</summary>
          <div className="disclosure-body">
            <div className="form-grid">
              <label>
                선택한 할 일
                <select value={selectedTaskId} onChange={(e) => setSelectedTaskId(e.target.value)}>
                  <option value="">선택 없음</option>
                  {taskCandidates.map((t) => (
                    <option value={t.id} key={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                어느 날에 추가
                <select onChange={(e) => e.target.value && addBlockForSelected(e.target.value)} defaultValue="">
                  <option value="">선택</option>
                  {days.map((d) => (
                    <option value={d.date} key={d.date}>
                      {d.label} ({d.date})
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="helper">MVP는 드래그 대신 선택 방식. 다음 단계에서 드래그&드롭.</p>
          </div>
        </details>
      </article>
    </section>
  );
}
