import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import type { Profile } from "@/config/profile";

type Item = Profile["lineup"][number];

function Card({ it }: { it: Item }) {
  return (
    <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-placeholder">
      <Image
        src={it.src}
        alt={`${it.name} 의자`}
        fill
        sizes="220px"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" aria-hidden="true" />
      {!it.linkId && (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-heading">준비 중</span>
      )}
      <span className="absolute inset-x-4 bottom-4 text-white">
        <span className="block whitespace-pre-line text-[17px] font-bold leading-snug">{it.line}</span>
        <span className="mt-2 flex items-center gap-1.5 text-[13px] text-white/80">
          <b className="font-bold text-white">{it.name}</b>
          {it.desc && <span>· {it.desc}</span>}
        </span>
      </span>
    </span>
  );
}

/** 하이백 말고도 고를 의자가 있다는 걸 보여주는 가로 줄 (옆으로 넘겨 본다) */
export default function LineUp({ items }: { items: Profile["lineup"] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-16" aria-labelledby="lineup-title">
      <SectionTitle id="lineup-title">다섯 가지 중에, 내 의자는?</SectionTitle>
      <p className="reveal mt-1.5 text-[15px] text-muted">같은 자리여도 어울리는 의자는 다르니까</p>
      <ul className="reveal -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <li key={it.name} className="w-[220px] flex-none snap-start">
            {it.linkId ? (
              <a
                href={`/go/${encodeURIComponent(it.linkId)}`}
                target="_blank"
                rel="nofollow noopener noreferrer"
                aria-label={`${it.name} 의자 보러 가기`}
                className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Card it={it} />
              </a>
            ) : (
              <div aria-label={`${it.name} 준비 중`}>
                <Card it={it} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
