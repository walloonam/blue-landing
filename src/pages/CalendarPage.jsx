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
  const [notice, setNotice] = useState('');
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
    setNotice(`${t.title} 일정을 ${date}에 배치했습니다.`);
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">배치</p>
            <h1>이번 주 배치</h1>
          </div>
          <button
            className="primary-btn"
            onClick={() => {
              dispatch({
                type: 'BLOCK_ADD',
                date: toISODate(new Date()),
                startMin: 9 * 60,
                durationMin: state.settings.defaultFocusMin,
                kind: 'focus',
                title: '집중 블록'
              });
              setNotice('오늘 일정에 기본 집중 블록을 추가했습니다.');
            }}
          >
            집중 블록
          </button>
        </div>
        <p className="helper">캘린더는 편집 화면이 아니라 배치 결과를 보는 곳입니다. 필요한 일만 시간으로 옮겨둡니다.</p>
        {notice ? <p className="helper helper-strong">{notice}</p> : null}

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
          <summary>할 일을 시간으로 옮기기</summary>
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
            <p className="helper">복잡한 드래그 대신, 필요한 할 일만 골라서 주간 계획에 배치합니다.</p>
          </div>
        </details>
      </article>
    </section>
  );
}
