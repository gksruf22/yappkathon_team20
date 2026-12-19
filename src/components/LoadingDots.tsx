/** 불러오는 중 표시. 화면 읽기 프로그램에는 앞의 글자("만드는 중")만 읽힌다. */
export function LoadingDots() {
  return (
    <span aria-hidden="true" className="loading-dots">
      <i />
      <i />
      <i />
    </span>
  );
}
