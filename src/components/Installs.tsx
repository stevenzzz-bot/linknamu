import SectionTitle from "@/components/SectionTitle";
import AssetImage from "@/components/AssetImage";
import type { Profile } from "@/config/profile";

export default function Installs({ installs }: { installs: Profile["installs"] }) {
  return (
    <section className="mt-16" aria-labelledby="installs-title">
      <SectionTitle id="installs-title" en="IN PLACE — WHERE WE SIT" sub="학원, 사무실, 독서실의 자리를 채워요">
        의자가 놓인 자리
      </SectionTitle>
      <div className="reveal mt-4 grid grid-cols-2 gap-2">
        {installs.images.map((img) => (
          <AssetImage
            key={img.src}
            src={img.src}
            alt={img.alt}
            sizes="(max-width: 480px) 50vw, 224px"
            className="aspect-square rounded-xl"
          />
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">{installs.caption}</p>
    </section>
  );
}
