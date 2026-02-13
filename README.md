# blue-landing

개인 일정/업무관리 웹앱 (사내 사용 전제, **로컬 저장만**).

- 오프라인 우선
- 개인 데이터 서버 전송 없음
- Dooray는 1차에서 API 연동 없이 링크/수동 흐름 중심

## Run

PowerShell (Windows):

```powershell
cd c:\Users\User\blue-landing
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

일반 환경:

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Features (MVP)

- `오늘`: Top3 체크, 다음 블록 표시, 인박스/타이머는 접기(disclosure)
- `할 일`: 로컬 CRUD(추가/편집/완료/삭제), Top3 지정, 블록 생성
- `캘린더`: 주간 블록 표시, 선택 업무로 블록 생성
- `루틴`: 오늘 체크, 주간 통계(접기)
- `회고`: 3문장 저장, 완료 목록(접기)
- `설정/백업`: 로컬 설정, JSON 내보내기/가져오기, 초기화

## Docs

- PRD: `docs/PRD.md`
- Design: `docs/DESIGN.md`

## Project Structure

- `src/store/*`: 로컬 상태/저장소
- `src/pages/*`: 라우팅 페이지
- `src/index.css`: 디자인 토큰 + 컴포넌트 스타일

## Notes

- 현재 저장소는 `localStorage` 기반입니다.
- 데이터가 커지면 IndexedDB로 전환하는 것이 다음 단계입니다.
