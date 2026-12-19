/** 화면 구현 전 자리 표시. 구현하면서 지운다. */
export function ComingSoon({ items }: { items: string[] }) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-5 text-sm leading-7 text-muted">
      <p className="font-semibold">구현 예정</p>
      <ul className="list-disc pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
