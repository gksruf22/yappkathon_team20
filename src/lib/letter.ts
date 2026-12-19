/** 공유 카드에 실을 편지 한 줄: 첫 문장 */
export function getFirstSentence(letter: string): string {
  const firstLine = letter.trim().split("\n")[0];
  return firstLine.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? firstLine;
}
