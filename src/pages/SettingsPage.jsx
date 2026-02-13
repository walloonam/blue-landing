import { useRef } from 'react';
import { useAppStore } from '../store/AppStore.jsx';

function download(filename, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function SettingsPage() {
  const { state, dispatch } = useAppStore();
  const fileRef = useRef(null);

  function exportJson() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      state
    };
    download('myflow-backup.json', JSON.stringify(payload, null, 2));
  }

  async function importJson(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || parsed.version !== 1 || !parsed.state) {
      alert('백업 파일 형식이 올바르지 않습니다.');
      return;
    }
    dispatch({ type: 'IMPORT_STATE', state: parsed.state });
    alert('가져오기 완료');
  }

  return (
    <section className="page-grid two-up">
      <article className="panel">
        <div className="panel-head">
          <div>
            <p className="eyebrow">설정</p>
            <h1>로컬 전용</h1>
          </div>
          <span className="pill">서버 전송 없음</span>
        </div>

        <div className="form-grid">
          <label>
            하루 시작 시간
            <select value={state.settings.dayStart} onChange={(e) => dispatch({ type: 'SETTINGS_SET', patch: { dayStart: e.target.value } })}>
              <option value="07:00">07:00</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
            </select>
          </label>
          <label>
            롤오버 규칙
            <select value={state.settings.rolloverRule} onChange={(e) => dispatch({ type: 'SETTINGS_SET', patch: { rolloverRule: e.target.value } })}>
              <option value="nextDay">미완료는 내일로</option>
              <option value="week">미완료는 이번주로</option>
              <option value="none">자동 이동 없음</option>
            </select>
          </label>
          <label>
            집중 세션 기본값
            <select value={String(state.settings.defaultFocusMin)} onChange={(e) => dispatch({ type: 'SETTINGS_SET', patch: { defaultFocusMin: parseInt(e.target.value, 10) } })}>
              <option value="50">50분</option>
              <option value="90">90분</option>
            </select>
          </label>
        </div>

        <p className="helper">개인 데이터는 이 브라우저에만 저장됩니다. (회사/외부 서버로 전송하지 않음)</p>
      </article>

      <article className="panel">
        <div className="panel-subhead">
          <h2>백업</h2>
          <p className="muted">내보내기/가져오기로 기기 변경이나 복구를 지원합니다.</p>
        </div>

        <div className="btn-row">
          <button className="primary-btn" onClick={exportJson}>내보내기(JSON)</button>
          <button className="ghost-btn" onClick={() => fileRef.current?.click()}>가져오기</button>
          <button
            className="ghost-btn"
            onClick={() => {
              if (!confirm('모든 로컬 데이터를 초기화할까요?')) return;
              dispatch({ type: 'RESET_STATE' });
            }}
          >
            초기화
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importJson(f);
              e.target.value = '';
            }}
          />
        </div>

        <div className="divider-h"></div>

        <div className="panel-subhead">
          <h2>Dooray</h2>
          <p className="muted">초기에는 연동 대신 링크/수동 가져오기를 권장합니다.</p>
        </div>

        <ul className="clean-list compact">
          <li><span>Dooray 링크를 할 일에 붙이기</span><em>지원</em></li>
          <li><span>텍스트 붙여넣기 파싱</span><em>2차</em></li>
          <li><span>API 연동(읽기)</span><em>정책 확인 후</em></li>
        </ul>
      </article>
    </section>
  );
}
