import AssetImage from "@/components/AssetImage";
import type { Profile } from "@/config/profile";

type Props = {
  name: string;
  bio: string;
  logo: string;
  hero: Profile["hero"];
  stats: Profile["stats"];
  /** 큰 글씨 아래 가격 한 줄 (예: 78,800원부터) */
  price?: string;
  priceNote?: string;
};

/** 첫 화면 — 큰 "HIGH BACK" 글씨 + 오른쪽으로 꽉 붙는 클라우드 그레이 사진 */
export default function MagazineHero({ name, bio, logo, hero, stats, price, priceNote }: Props) {
  return (
    <header className="rise" style={{ "--i": 0 } as React.CSSProperties}>
      <div className="flex items-center gap-2.5">
        <AssetImage src={logo} alt={`${name} 로고`} sizes="32px" className="h-8 w-8 flex-none rounded-lg !bg-surface" />
        <span className="text-[17px] font-extrabold text-heading">{name}</span>
      </div>

      <h1 className="relative z-10 mt-6 text-[64px] font-black leading-[0.92] tracking-[-0.04em] text-heading">
        HIGH
        <br />
        BACK
        <span className="sr-only"> · {name} 하이백 메쉬 의자</span>
      </h1>

      <div className="mt-3 grid grid-cols-[1fr_1.45fr] items-end gap-4">
        <div className="pb-1">
          <p className="text-[15px] leading-snug text-muted">{bio}</p>
          {price && (
            <p className="mt-4 text-[22px] font-extrabold leading-none text-heading">
              {price}
              {priceNote && <span className="mt-1.5 block text-[13px] font-medium text-muted">{priceNote}</span>}
            </p>
          )}
          {stats.length > 0 && (
            <ul className="mt-4 space-y-0.5 text-[13px] text-muted">
              {stats.map((s) => (
                <li key={s.value}>
                  {s.value} {s.label}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="-mr-5 -mt-[72px]">
          <AssetImage
            src={hero.src}
            alt={hero.alt}
            sizes="(max-width: 480px) 60vw, 280px"
            priority
            className="aspect-[4/5] rounded-l-2xl"
          />
        </div>
      </div>
    </header>
  );
}
