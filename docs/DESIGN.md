# Design System (My Flow) - Low Density Update

PRD(`docs/PRD.md`)의 "한 화면 한 목표"와 "점진적 노출"을 UI로 강제하는 규칙입니다.

## Visual Direction
- Tone: Calm + Precise + Fast
- 기본은 "넓게"(comfortable). 정보는 숨기고, 필요할 때 펼치기.
- 전체 셸은 밝은 블루 계열 그라데이션 + 반투명 패널(glass layer) 조합으로, 가볍고 집중되는 인상을 유지한다.
- 장식은 배경과 레이어에서 해결하고, 본문 컴포넌트는 과하게 무겁지 않게 유지한다.

## Shell Structure
1. 앱 셸은 `sidebar + workspace` 2단 구조
- 사이드바는 이동과 브랜드 역할에 집중
- 워크스페이스는 현재 페이지의 핵심 행동만 보여주는 영역

2. 상단 헤더는 페이지 컨텍스트를 설명해야 함
- `eyebrow + title + short description` 3단 구성을 기본으로 사용
- 페이지마다 카피가 바뀌어야 하며, 현재 화면의 목적이 첫 시선에 이해돼야 함

3. 상단 액션은 실제 흐름과 연결되어야 함
- 장식용 버튼, 더미 카운트, 의미 없는 CTA는 두지 않음
- `ghost`는 현재 위치 복귀/보조 이동
- `primary`는 다음 단계 이동 1개만 강조
- 같은 목적의 액션을 여러 화면에서 반복 강조하지 않음

## Layout Rules
1. 기본 레이아웃은 단일 컬럼
- `page-grid`는 1컬럼이 기본
- 2컬럼(`.two-up`)은 설정/백업처럼 동급 정보가 나란히 있을 때만 사용
- `aside`형 2컬럼은 정말 필요한 화면에서만 사용

2. 정보 위계는 카드 안에서 해결
- 페이지 안의 큰 우선순위는 `panel-head`, `panel-subhead`, `helper` 순서로 읽히게 구성
- 같은 깊이의 정보는 동일한 여백과 카드 톤을 유지
- 섹션명만 읽어도 기능 역할이 추측 가능해야 함

3. 접기 패턴(details)
- 인박스/통계/부가 정보는 기본 접힘
- `summary`는 버튼처럼 보이되, 본문보다 한 단계 약한 강조를 사용

## Components (Class-Based)
- `.tool-shell`: 앱 전체 프레임
- `.sidebar`: 내비게이션과 보조 컨텍스트
- `.workspace`: 실제 작업 영역
- `.topbar`: 페이지 카피 + 상단 액션
- `.topbar-copy`: 현재 페이지 설명 블록
- `.disclosure`: details 래퍼
- `.disclosure > summary`: 접기 헤더
- `.page-grid`: 기본 1컬럼
- `.page-grid.two-up`: 동급 패널 2개 배치
- `.primary-btn`: 현재 화면의 대표 액션
- `.ghost-btn`: 보조 액션 / 이동

## Typography
- 브랜드/페이지 타이틀은 `Syne`, 본문은 `Space Grotesk`를 사용
- 제목은 짧고 크게, 설명은 1~2문장 이내로 유지
- 설명 텍스트는 본문보다 약해야 하지만 숨기지는 않음

## Color And Elevation
- Accent는 진한 블루와 시안 계열 그라데이션을 사용
- 카드와 셸은 흰색 기반 반투명 패널로 통일
- 선택 상태, 활성 탭, 포커스 상태는 같은 accent 계열로 묶어 일관성을 유지
- 경계선은 강한 회색 대신 옅은 블루 라인을 사용

## Interaction
- Primary 액션 1개만 강조 (`.primary-btn`)
- 나머지는 `.ghost-btn`
- 클릭 가능한 목록(`.list-row.selectable`, `.nav-item`)은 hover에서 미세하게 떠오르는 정도만 사용
- 키보드 포커스는 시안 계열 outline으로 명확하게 드러나야 함
- 사용자가 "어디서 수정하고, 어디서 실행하고, 어디서 배치하는지" 헷갈리지 않게 액션 위치를 고정한다

## Responsive
- 1080px 이하에서는 `sidebar`를 아래로 보내고 `workspace`를 우선 노출
- 2컬럼 레이아웃은 태블릿 이하에서 모두 1컬럼으로 접음
- 680px 이하에서는 상단 액션 버튼이 가로폭을 충분히 차지하도록 확장

## Documentation Rule
- 셸 구조, 주요 액션 방식, 시각 위계가 바뀌면 `docs/DESIGN.md`를 함께 갱신한다
- 제품 목적이나 기능 범위가 바뀌는 경우에만 `docs/PRD.md`를 갱신한다

## Next
- 페이지별 핵심 액션을 실제 기능과 더 직접 연결
- 빈 상태와 피드백 메시지의 톤 통일
- IndexedDB로 저장소 업그레이드(데이터 커져도 안정)
