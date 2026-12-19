// "내년의 작은 첫걸음" 템플릿. AI를 붙인 뒤에는 실패·타임아웃 시 폴백으로 쓴다.
const TEMPLATES: { pattern: RegExp; steps: string[] }[] = [
  {
    pattern: /영어|외국어|일본어|중국어/,
    steps: ["매일 단어 5개만 보기", "주말에 짧은 영상 하나 보기", "자기 전 문장 하나 읽기"],
  },
  {
    pattern: /운동|헬스|러닝|달리기|다이어트/,
    steps: ["일요일마다 동네 한 바퀴", "자기 전 스트레칭 5분", "하루 한 층은 계단으로"],
  },
  {
    pattern: /연락|친구|가족/,
    steps: ["월요일에 안부 한 줄 보내기", "한 달에 한 명 만나기", "떠오를 때 사진 한 장 보내기"],
  },
  {
    pattern: /악기|기타|피아노|드럼/,
    steps: ["하루 10분 악기 잡아보기", "좋아하는 곡 한 마디 치기", "주말에 연습 영상 하나 보기"],
  },
  {
    pattern: /정리|청소/,
    steps: ["서랍 한 칸만 비우기", "자기 전 5분 제자리에 두기", "안 쓰는 물건 하나 꺼내기"],
  },
  {
    pattern: /책|독서/,
    steps: ["하루에 두 쪽만 읽기", "가방에 책 한 권 넣어두기", "주말에 서점 들르기"],
  },
  {
    pattern: /블로그|글|일기/,
    steps: ["일주일에 세 줄 쓰기", "메모장에 제목 하나 적기", "사진 한 장으로 글 하나"],
  },
];

const DEFAULT_STEPS = ["하루 5분만 해보기", "달력에 시작할 날 적기", "필요한 것 하나 찾아보기"];

export function getTemplateFirstSteps(title: string): string[] {
  return TEMPLATES.find(({ pattern }) => pattern.test(title))?.steps ?? DEFAULT_STEPS;
}
