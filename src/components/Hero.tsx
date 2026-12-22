import AssetImage from "@/components/AssetImage";
import type { Profile } from "@/config/profile";

export default function Hero({ hero }: { hero: Profile["hero"] }) {
  return (
    <div className="rise settle relative" style={{ "--i": 0 } as React.CSSProperties}>
      <AssetImage
        src={hero.src}
        alt={hero.alt}
        sizes="(max-width: 480px) 100vw, 448px"
        priority
        className="aspect-video rounded-xl"
      />
      <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/60 via-black/0 to-transparent" aria-hidden="true" />
      <span lang="en" className="pointer-events-none absolute bottom-3.5 left-4 text-white" aria-hidden="true">
        <span className="block text-[11px] font-bold tracking-[0.22em] text-white/80">NAJ-H01 HIGH BACK</span>
        <span className="mt-0.5 block font-serif text-[22px] italic leading-tight">My Chair, My Pride.</span>
      </span>
    </div>
  );
}
