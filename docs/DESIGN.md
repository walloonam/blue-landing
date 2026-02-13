# Design System (My Flow) - Low Density Update

PRD(`docs/PRD.md`)의 "한 화면 한 목표"와 "점진적 노출"을 UI로 강제하는 규칙입니다.

## Visual Direction
- Tone: Calm + Precise + Fast
- 기본은 "넓게"(comfortable). 정보는 숨기고, 필요할 때 펼치기.

## Layout Rules
1. 기본 레이아웃은 단일 컬럼
- `page-grid`는 1컬럼이 기본
- 2컬럼(aside)은 정말 필요한 화면(할 일 편집)에서만 사용

2. 접기 패턴(details)
- 인박스/통계/부가 정보는 기본 접힘
- summary는 버튼처럼 보여야 함

## Components (Class-Based)
- `.disclosure`: details 래퍼
- `.disclosure > summary`: 접기 헤더
- `.page-grid`: 기본 1컬럼
- `.page-grid.aside`: 2컬럼(선택)

## Typography
- 제목은 더 짧게, 보조 설명은 숨기거나 접기 내부로

## Interaction
- Primary 액션 1개만 강조 (`.primary-btn`)
- 나머지는 `.ghost-btn`

## Next
- 키보드 네비게이션(Enter/ESC)과 포커스 링 보강
- IndexedDB로 저장소 업그레이드(데이터 커져도 안정)

