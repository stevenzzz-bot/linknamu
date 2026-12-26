import ShipTimer from "@/components/ShipTimer";
import type { LinkItem } from "@/config/profile";

type Offer = NonNullable<LinkItem["offer"]>;

/** 대표 상품 — 이름, 할인 전후 가격, 혜택, 구매 버튼. 칩·배지 없이 글자 위계로만 */
export default function OfferCard({ link }: { link: LinkItem & { offer: Offer } }) {
  const o = link.offer;
  return (
    <a
      href={`/go/${encodeURIComponent(link.id)}`}
      target="_blank"
      rel="nofollow noopener noreferrer"
      className="group block rounded-brand bg-ink px-5 py-5 text-white transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none"
    >
      {o.badge && (
        <span className="mb-2.5 inline-flex items-center rounded-brand border border-white px-2.5 py-1 text-[13px] font-bold text-white">
          {o.badge}
        </span>
      )}
      <span className="flex items-baseline justify-between gap-3">
        <span className="title text-[22px] font-extrabold leading-snug">{o.name}</span>
        <span className="flex-none text-sm text-white/75">
          <svg
            viewBox="0 0 20 20"
            className="mr-1 inline h-[1em] w-[1em] align-[-0.125em] text-point-on-dark"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" />
          </svg>
          별점 4.9
        </span>
      </span>

      <span className="mt-4 flex items-baseline gap-2 text-[15px]">
        <span className="text-white/55 line-through decoration-white/40">{o.was}</span>
        <span className="font-bold text-white">{o.discount}</span>
      </span>
      <span className="mt-1 block text-[34px] font-extrabold leading-none tracking-[-0.02em]">{o.now}</span>
      {o.effective && (
        <span className="mt-2 block text-[13px] leading-snug text-white/60">
          혜택 체감가 {o.effective}
          {o.effectiveNote && <> · {o.effectiveNote}</>}
        </span>
      )}
      <span className="mt-1 block text-[15px] leading-relaxed text-white/80">
        {[o.shipping, ...o.perks].filter(Boolean).join(" · ")}
      </span>

      {o.incoming ? (
        <span className="mt-4 block border-t border-white/15 pt-4">
          <span className="block text-[15px] font-semibold text-white">{o.incoming}</span>
          <span className="mt-1 block text-[13px] text-white/65">
            {o.preorder ? "지금 주문하면 들어오는 대로 보내 드려요" : "지금은 품절이에요. 스토어에서 미리 볼 수 있어요"}
          </span>
        </span>
      ) : (
        o.arrival && <ShipTimer arrival={o.arrival} closedDays={o.closedDays} />
      )}

      <span className="mt-5 flex min-h-[58px] items-center justify-center rounded-brand bg-point text-[17px] font-extrabold text-black transition group-hover:brightness-105 motion-reduce:transition-none">
        {o.incoming && !o.preorder ? "스마트스토어에서 보기" : o.cta}
      </span>
    </a>
  );
}
