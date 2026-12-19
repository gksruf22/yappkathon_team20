# TO. MYSELF

올해 끝내지 못한 일을 정리하고, 나에게 선물과 편지를 포장해 크리스마스에 직접 열어보는 서비스.
기획은 [PLAN.md](./PLAN.md)를 참고하세요.

## 시작하기

```bash
npm install
npm run dev
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 (http://localhost:3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |
| `npm run typecheck` | 타입 검사 |

## 화면

화면 명세는 [docs/FE/SCREENS.md](./docs/FE/SCREENS.md), 디자인 토큰 원본은 [docs/FE/tokens.css](./docs/FE/tokens.css)입니다.

| 경로 | 화면 | 들어갈 수 있는 조건 |
|---|---|---|
| `/` | 홈 | |
| `/empty` | 1. 비우기 | 포장 전 |
| `/decide` | 2. 정하기 | 포장 전, 항목 1개 이상 |
| `/wrap` | 3. 포장하기 | 포장 전, 모든 항목을 정함 |
| `/tree` | 트리 아래 | 포장 후 |
| `/open` | 개봉 | 12/25 이후 또는 데모 |
| `/share` | 공유 | 12/25 이후 또는 데모 |

## 구조

```
src/
  app/(input)/  비우기 · 정하기 · 포장하기 (오트밀 배경)
  app/(knit)/   트리 아래 · 개봉 · 공유 (니트 배경)
  components/   공용 컴포넌트 (선물 상자, 눈, 아이콘 등)
  lib/          상수·카피, 날짜 계산, 첫걸음 템플릿, 데모 시드
  store/        zustand 스토어 (localStorage에 자동 저장)
  types/        데이터 모델
```

- 배경 음악은 `public/bgm.mp3`입니다. 이 프로젝트용으로 직접 만든 8비트 칩튠 곡이며, 파일만 바꾸면 교체됩니다.
- 데모 모드는 `src/lib/constants.ts`의 `DEMO_MODE`로 켜고 끕니다.
- 기록은 기기의 `localStorage`(`to-myself` 키)에 저장됩니다.
- 서버로 나가는 것은 두 가지뿐입니다 (`src/lib/api.ts`, 자세한 내용은 [BACKEND.md](./BACKEND.md)).
  - 편지 첫 문장 제안: 고른 리본 프리셋의 id만 보냅니다.
  - 한 해 리포트: 사용자가 동의하면 이어가기·보관하기 항목과 리본 문구를 보냅니다.
- `GEMINI_API_KEY`가 없으면 준비된 문장으로 대신합니다.
