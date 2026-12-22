import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import type { Profile } from "@/config/profile";

type Item = Profile["lineup"][number];

function Card({ it }: { it: Item }) {
  return (
    <>
      <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-placeholder">
        <Image
          src={it.src}
          alt={`${it.name} 의자`}
          fill
          sizes="112px"
          className={`object-cover ${it.linkId ? "" : "opacity-60 grayscale-[40%]"}`}
        />
        {!it.linkId && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-heading">
            준비 중
          </span>
        )}
      </span>
      <span className="mt-1.5 block text-center text-[13px] font-bold text-ink">{it.name}</span>
      {it.desc && <span className="block text-center text-[12px] text-muted">{it.desc}</span>}
    </>
  );
}

/** 하이백 말고도 고를 의자가 있다는 걸 보여주는 가로 줄 (옆으로 넘겨 본다) */
export default function LineUp({ items }: { items: Profile["lineup"] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-16" aria-labelledby="lineup-title">
      <div className="flex items-baseline justify-between">
        <SectionTitle id="lineup-title">다른 의자도 있어요</SectionTitle>
        <span className="text-[13px] text-muted">옆으로 넘겨 보기</span>
      </div>
      <ul className="reveal -mx-5 mt-4 flex snap-x scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <li key={it.name} className="w-[112px] flex-none snap-start">
            {it.linkId ? (
              <a
                href={`/go/${encodeURIComponent(it.linkId)}`}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
