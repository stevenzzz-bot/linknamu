/** 섹션 제목 — 위에 작은 영어 한 줄(en), 아래에 작은 설명(sub) */
export default function SectionTitle({
  id,
  children,
  en,
  sub,
}: {
  id: string;
  children: React.ReactNode;
  en?: string;
  sub?: React.ReactNode;
  /** 예전 호출부 호환용 (쓰지 않음) */
  note?: React.ReactNode;
}) {
  return (
    <div className="reveal">
      {en && (
        <p lang="en" className="mb-2 text-[12px] font-bold tracking-[0.22em] text-point">
          {en}
        </p>
      )}
      <h2 id={id} className="text-xl font-extrabold leading-tight text-heading">
        {children}
      </h2>
      {sub && <p className="mt-1.5 text-[15px] text-muted">{sub}</p>}
    </div>
  );
}
