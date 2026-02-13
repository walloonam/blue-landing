import { useMemo, useState } from 'react';
import { useAppStore } from '../store/AppStore.jsx';
import { toISODate } from '../store/utils.js';

export default function ReflectionPage() {
  const { state, dispatch } = useAppStore();
  const today = toISODate(new Date());
  const entry = state.reflections?.[today] || { good: '', bad: '', next: '' };

  const [good, setGood] = useState(entry.good);
  const [bad, setBad] = useState(entry.bad);
  const [next, setNext] = useState(entry.next);

  const completedToday = useMemo(() => {
    return state.tasks.filter((t) => t.status === 'done' && t.completedAt && t.completedAt.slice(0, 10) === today);
  }, [state.tasks, today]);

  function save() {
    dispatch({ type: 'REFLECTION_SET', date: today, patch: { good, bad, next } });
  }

  return (
    <section className="page-grid">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">회고</p>
            <h1>3문장</h1>
          </div>
          <button className="primary-btn" onClick={save}>저장</button>
        </div>

        <div className="form">
          <label>
            잘한 점
            <textarea className="textarea" value={good} onChange={(e) => setGood(e.target.value)} placeholder="오늘 잘한 점 한 가지" />
          </label>
          <label>
            아쉬운 점
            <textarea className="textarea" value={bad} onChange={(e) => setBad(e.target.value)} placeholder="방해 요소, 놓친 것" />
          </label>
          <label>
            내일 한 가지
            <textarea className="textarea" value={next} onChange={(e) => setNext(e.target.value)} placeholder="내일은 이것만 하자" />
          </label>
        </div>

        <details className="disclosure">
          <summary>오늘 완료 목록(접기)</summary>
          <div className="disclosure-body">
            {completedToday.length ? (
              <ul className="clean-list compact">
                {completedToday.map((t) => (
                  <li key={t.id}>
                    <span>{t.title}</span>
                    <em>완료</em>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="helper">오늘 완료한 항목이 없습니다.</p>
            )}
          </div>
        </details>
      </article>
    </section>
  );
}
