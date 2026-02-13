import { useMemo } from 'react';
import { useAppStore } from '../store/AppStore.jsx';
import { addDays, startOfWeekISO, toISODate } from '../store/utils.js';

export default function RoutinesPage() {
  const { state, dispatch } = useAppStore();
  const today = toISODate(new Date());
  const monday = startOfWeekISO(new Date());
  const weekDates = Array.from({ length: 7 }).map((_, i) => toISODate(addDays(monday, i)));

  const routineStats = useMemo(() => {
    return state.routines.map((r) => {
      const count = weekDates.reduce((sum, d) => sum + (r.logs?.[d] ? 1 : 0), 0);
      const progress = r.targetPerWeek ? Math.round((count / r.targetPerWeek) * 100) : 0;
      return { ...r, count, progress: Math.min(100, progress) };
    });
  }, [state.routines, weekDates]);

  function addRoutine() {
    const title = window.prompt('루틴 이름');
    if (!title) return;
    const target = parseInt(window.prompt('주간 목표 횟수', '5') || '5', 10);
    dispatch({ type: 'ROUTINE_ADD', title, targetPerWeek: Number.isFinite(target) ? target : 5 });
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">루틴</p>
            <h1>오늘 체크</h1>
          </div>
          <button className="primary-btn" onClick={addRoutine}>추가</button>
        </div>

        {state.routines.length ? (
          <div className="list">
            {state.routines.map((r) => (
              <label className="row" key={r.id}>
                <input
                  type="checkbox"
                  checked={Boolean(r.logs?.[today])}
                  onChange={() => dispatch({ type: 'ROUTINE_TOGGLE_TODAY', id: r.id, date: today })}
                />
                <span>{r.title}</span>
                <span className="pill">{Boolean(r.logs?.[today]) ? '완료' : '미완료'}</span>
                <span className="pill">주 {r.targetPerWeek}</span>
              </label>
            ))}
          </div>
        ) : (
          <p className="helper">루틴이 없습니다.</p>
        )}

        <details className="disclosure">
          <summary>주간 통계(접기)</summary>
          <div className="disclosure-body">
            <div className="routine-list">
              {routineStats.map((r) => (
                <div className="routine-item" key={r.id}>
                  <div>
                    <strong>{r.title}</strong>
                    <p className="muted">주 {r.targetPerWeek}회 · 이번주 {r.count}회</p>
                  </div>
                  <div className="mini-bar" aria-hidden="true">
                    <b style={{ width: `${r.progress}%` }}></b>
                  </div>
                  <em>{r.progress}%</em>
                </div>
              ))}
            </div>
          </div>
        </details>
      </article>
    </section>
  );
}
