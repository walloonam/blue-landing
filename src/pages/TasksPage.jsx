import { useMemo, useState } from 'react';
import { useAppStore } from '../store/AppStore.jsx';
import { addDays, clamp, minutesFromHHMM, toISODate } from '../store/utils.js';

const FILTERS = [
  ['today', '오늘'],
  ['inbox', '인박스'],
  ['week', '이번주'],
  ['someday', '언젠가'],
  ['done', '완료']
];

function labelToPriority(p) {
  if (p === '높음') return 'high';
  if (p === '낮음') return 'low';
  return 'mid';
}

function priorityToLabel(p) {
  if (p === 'high') return '높음';
  if (p === 'low') return '낮음';
  return '중간';
}

function priorityTagClass(p) {
  if (p === 'high') return 'high';
  if (p === 'low') return 'low';
  return 'mid';
}

export default function TasksPage() {
  const { state, dispatch } = useAppStore();
  const today = toISODate(new Date());
  const [filter, setFilter] = useState('today');
  const [selectedId, setSelectedId] = useState(state.tasks[0]?.id || null);

  const list = useMemo(() => {
    const tasks = state.tasks.slice();
    if (filter === 'done') return tasks.filter((t) => t.status === 'done');
    return tasks.filter((t) => t.status !== 'done' && t.bucket === filter);
  }, [state.tasks, filter]);

  const selected = useMemo(() => {
    return state.tasks.find((t) => t.id === selectedId) || list[0] || null;
  }, [state.tasks, selectedId, list]);

  function addTask() {
    dispatch({ type: 'TASK_ADD', title: '새 할 일', bucket: filter === 'done' ? 'inbox' : filter, priority: 'mid' });
  }

  function updateSelected(patch) {
    if (!selected) return;
    dispatch({ type: 'TASK_UPDATE', id: selected.id, patch });
  }

  function blockSelected() {
    if (!selected) return;
    const start = minutesFromHHMM('15:00');
    dispatch({
      type: 'BLOCK_ADD',
      date: selected.dueDate || today,
      startMin: start,
      durationMin: clamp(selected.estimateMin || state.settings.defaultFocusMin, 20, 180),
      kind: 'task',
      title: selected.title,
      taskId: selected.id
    });
  }

  function moveToTomorrow() {
    if (!selected) return;
    const t = addDays(new Date(), 1);
    updateSelected({ bucket: 'today', dueDate: toISODate(t) });
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">할 일</p>
            <h1>리스트</h1>
          </div>
          <button className="primary-btn" onClick={addTask}>추가</button>
        </div>

        <div className="tabs">
          {FILTERS.map(([key, label]) => (
            <button key={key} className={`tab${filter === key ? ' active' : ''}`} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>

        <div className="list">
          {list.length ? (
            list.map((t) => (
              <button
                type="button"
                className={`list-row selectable${selected?.id === t.id ? ' selected' : ''}`}
                key={t.id}
                onClick={() => setSelectedId(t.id)}
              >
                <div className="list-main">
                  <strong>{t.title}</strong>
                  <p className="muted">{t.dueDate || '마감 없음'} · {t.estimateMin ? `${t.estimateMin}m` : '시간 미설정'}</p>
                </div>
                <b className={`tag ${priorityTagClass(t.priority)}`}>{priorityToLabel(t.priority)}</b>
              </button>
            ))
          ) : (
            <p className="helper">표시할 할 일이 없습니다.</p>
          )}
        </div>

        <details className="disclosure" open>
          <summary>편집(선택한 할 일)</summary>
          <div className="disclosure-body">
            {!selected ? (
              <p className="helper">할 일을 선택하세요.</p>
            ) : (
              <>
                <div className="form-grid">
                  <label>
                    제목
                    <input value={selected.title} onChange={(e) => updateSelected({ title: e.target.value })} />
                  </label>
                  <label>
                    버킷
                    <select value={selected.bucket} onChange={(e) => updateSelected({ bucket: e.target.value })}>
                      <option value="inbox">인박스</option>
                      <option value="today">오늘</option>
                      <option value="week">이번주</option>
                      <option value="someday">언젠가</option>
                    </select>
                  </label>
                  <label>
                    우선순위
                    <select value={priorityToLabel(selected.priority)} onChange={(e) => updateSelected({ priority: labelToPriority(e.target.value) })}>
                      <option>높음</option>
                      <option>중간</option>
                      <option>낮음</option>
                    </select>
                  </label>
                  <label>
                    마감일(선택)
                    <input type="date" value={selected.dueDate || ''} onChange={(e) => updateSelected({ dueDate: e.target.value || null })} />
                  </label>
                  <label>
                    예상시간(분)
                    <input type="number" min="5" step="5" value={selected.estimateMin ?? ''} onChange={(e) => updateSelected({ estimateMin: e.target.value ? parseInt(e.target.value, 10) : null })} />
                  </label>
                  <label>
                    Dooray 링크(선택)
                    <input value={selected.link || ''} onChange={(e) => updateSelected({ link: e.target.value })} placeholder="https://..." />
                  </label>
                </div>

                <div className="divider-h"></div>

                <div className="btn-row">
                  <button className="ghost-btn" onClick={moveToTomorrow}>내일로</button>
                  <button className="ghost-btn" onClick={() => dispatch({ type: 'TASK_TOGGLE_DONE', id: selected.id })}>
                    {selected.status === 'done' ? '되돌리기' : '완료'}
                  </button>
                  <button className="ghost-btn" onClick={() => dispatch({ type: 'TASK_SET_TOP3', id: selected.id, rank: 1 })}>Top1</button>
                  <button className="ghost-btn" onClick={() => dispatch({ type: 'TASK_SET_TOP3', id: selected.id, rank: 2 })}>Top2</button>
                  <button className="ghost-btn" onClick={() => dispatch({ type: 'TASK_SET_TOP3', id: selected.id, rank: 3 })}>Top3</button>
                  <button className="primary-btn" onClick={blockSelected}>시간 블록</button>
                  <button className="ghost-btn" onClick={() => dispatch({ type: 'TASK_DELETE', id: selected.id })}>삭제</button>
                </div>
              </>
            )}
          </div>
        </details>
      </article>
    </section>
  );
}
