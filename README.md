# 보험사 금융 IT 인터페이스 통합관리시스템 (프로토타입)

보험사 내부 핵심 시스템과 외부 기관(금감원, 제휴사, 금융기관 등) 간 연계 인터페이스를 **운영자 관점에서 통합 조회·조치**할 수 있도록 구성한 **프론트엔드 전용 프로토타입**입니다. 실제 외부 기관 연동·백엔드·DB는 없으며, **브라우저 메모리 상의 mock 데이터와 React state**로 동작합니다.

## 실행 방법

```bash
cd insurance-interface-mgmt
npm install
npm run dev
```

브라우저에서 표시되는 로컬 주소(기본 `http://localhost:5173`)로 접속합니다. 최초 진입 시 `/dashboard`로 이동합니다.

## 빌드

```bash
npm run build
npm run preview
```

## 기술 스택

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Recharts
- lucide-react
- react-router-dom

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `/dashboard` | 전체/정상/실패/대기 지표, 7일 장애 추이, 프로토콜 분포, 최근 실패·실행 요약 |
| `/interfaces` | 인터페이스 목록, 검색·상태·프로토콜 필터, 행 클릭 시 상세 이동 |
| `/interfaces/:id` | 기본 정보·설명·실행 이력·로그, **수동 실행**·**재처리** |
| `/incidents` | 실패 상태만 별도 테이블, 재처리·상세 이동 |
| `/logs` | 인터페이스명·상태·기간 필터, 로그 목록 및 상세 패널 |

## 주요 기능

- **상태 관리**: `SUCCESS` / `FAILED` / `WAITING` 배지 및 색상을 화면 전반에서 통일해 표시합니다.
- **재처리**: 실패 인터페이스에 대해 재처리 시 상태를 `SUCCESS`로 바꾸고, 최근 실행 시각·실행 이력·로그(재처리 성공 메시지)를 추가합니다. 대시보드·장애 목록에 즉시 반영됩니다.
- **수동 실행**: 상세 화면에서 수동 실행 시 **무작위(또는 내부 규칙)** 로 성공/실패가 결정되며, 이력·로그·에러 코드/메시지가 함께 갱신됩니다.
- **검색·필터**: 인터페이스 목록(검색·상태·프로토콜), 로그 조회(인터페이스명·상태·기간)를 지원합니다.
- **대시보드 연동**: 다른 페이지에서 발생한 실행·재처리 결과가 대시보드 카운트와 최근 목록에 반영됩니다.

## 프로젝트 구조 (요약)

- `src/components` — 배지, 카드, 테이블, 버튼 등 UI 조각
- `src/pages` — 화면 단위
- `src/data` — mock 시드 데이터
- `src/types` — 도메인 타입 정의
- `src/utils` — 포맷, ID 생성, 대시보드 집계
- `src/context` — React Context 정의(`interfaceAppContext.ts`) 및 Provider(`InterfaceAppProvider.tsx`)
- `src/hooks` — `useInterfaceApp` 등 UI에서 사용하는 훅
- `src/layouts` — 사이드바·헤더 레이아웃

## 참고

본 저장소는 **제출·시연용 프로토타입**입니다. 데이터는 새로고침 시 초기 시드로 되돌아갑니다.
