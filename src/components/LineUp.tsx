import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import type { Profile } from "@/config/profile";

type Item = Profile["lineup"][number];

function Card({ it, n }: { it: Item; n: number }) {
  return (
    <span className="relative block aspect-[4/5] overflow-hidden rounded-brand bg-placeholder">
      <Image
        src={it.src}
        alt={`${it.name} 의자`}
        fill
        sizes="220px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span
        className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 to-black/0"
        aria-hidden="true"
      />
      <span
        className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent"
        aria-hidden="true"
      />
      <span className="absolute left-4 top-3.5 flex items-baseline gap-2 text-white" aria-hidden="true">
        <span className="text-[11px] font-semibold tabular-nums text-white/70">{String(n).padStart(2, "0")}</span>
        <span className="text-[13px] font-extrabold tracking-[0.18em]">{it.en}</span>
      </span>
      {!it.linkId && (
        <span className="absolute right-3 top-3 rounded-brand bg-white px-2.5 py-1 text-[11px] font-bold text-heading">
          준비 중
        </span>
      )}
      <span className="absolute inset-x-4 bottom-4 text-white">
        <span className="block whitespace-pre-line text-[17px] font-bold leading-snug">{it.line}</span>
        <span className="mt-2 flex items-center gap-1.5 text-[13px] text-white/80">
          <b className="font-bold text-white">{it.name}</b>
          {it.desc && <span>· {it.desc}</span>}
        </span>
        {(it.price || it.incoming) && (
          <span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-white/80">
            {it.price && <b className="font-bold text-white">{it.price}</b>}
            {it.incoming && <span>{it.price && "· "}{it.incoming}</span>}
          </span>
        )}
      </span>
    </span>
  );
}

/** 하이백 말고도 고를 의자가 있다는 걸 보여주는 가로 줄 (옆으로 넘겨 본다) */
export default function LineUp({ items }: { items: Profile["lineup"] }) {
  if (items.length === 0) return null;
  const incoming = items.find((it) => it.incoming)?.incoming;
  return (
    <section className="mt-14" aria-labelledby="lineup-title">
      <SectionTitle id="lineup-title">다섯 가지 중에, 내 의자는?</SectionTitle>
      <p className="reveal mt-1.5 text-[15px] text-muted">같은 자리여도 어울리는 의자는 다르니까</p>
      {incoming && (
        <p className="reveal mt-1 text-[15px] font-bold text-heading">신제품 · {incoming} 예정 · 무료배송</p>
      )}
      <ul className="reveal -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:pb-3 sm:[scrollbar-width:thin] [&::-webkit-scrollbar]:hidden">
        {items.map((it, i) => (
          <li key={it.name} className="w-[220px] flex-none snap-start">
            {it.linkId ? (
              <a
                href={`/go/${encodeURIComponent(it.linkId)}`}
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label={[`${it.name} 의자`, it.price, it.incoming, "보러 가기"].filter(Boolean).join(", ")}
                className="group block rounded-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Card it={it} n={i + 1} />
              </a>
            ) : (
              <div aria-label={`${it.name} 준비 중`}>
                <Card it={it} n={i + 1} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
