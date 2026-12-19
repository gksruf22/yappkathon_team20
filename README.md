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

| 경로 | 화면 |
|---|---|
| `/` | HOME |
| `/empty` | 비우기 |
| `/decide` | 정하기 |
| `/gift` | 선물 |
| `/letter` | 편지 |
| `/tree` | 트리 아래 |
| `/open` | 개봉 |
| `/share` | 공유 |

## 구조

```
src/
  app/          라우트 (비우기~공유는 (flow) 그룹에서 레이아웃 공유)
  components/   공용 컴포넌트
  lib/          상수·카피, 날짜 계산, 데모 시드
  store/        zustand 스토어 (localStorage에 자동 저장)
  types/        데이터 모델
```

- 데모 모드는 `src/lib/constants.ts`의 `DEMO_MODE`로 켜고 끕니다.
- 기록은 기기의 `localStorage`(`to-myself` 키)에만 저장됩니다.
