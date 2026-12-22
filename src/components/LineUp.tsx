import Image from "next/image";
import type { Profile } from "@/config/profile";

/** 하이백 말고도 고를 의자가 있다는 걸 보여주는 가로 줄 */
export default function LineUp({ items }: { items: Profile["lineup"] }) {
  if (items.length === 0) return null;
  return (
    <section className="rise mt-8" style={{ "--i": 2 } as React.CSSProperties} aria-label="다른 의자">
      <div className="flex items-baseline justify-between border-t border-rule pt-3">
        <h2 className="text-[15px] font-extrabold tracking-wide text-heading">LINE UP</h2>
        <span className="text-[13px] text-muted">하이백 외 {items.length}가지 의자</span>
      </div>
      <ul className="-mx-5 mt-3 flex snap-x gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <li key={it.name} className="w-[104px] flex-none snap-start">
            <a
              href={`/go/${encodeURIComponent(it.linkId)}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-placeholder">
                <Image src={it.src} alt={`${it.name} 의자`} fill sizes="104px" className="object-cover" />
              </span>
              <span className="mt-1.5 block text-center text-[13px] font-semibold text-ink">{it.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
