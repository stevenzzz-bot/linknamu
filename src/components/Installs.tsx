import SectionTitle from "@/components/SectionTitle";
import AssetImage from "@/components/AssetImage";
import type { Profile } from "@/config/profile";

/** 납품 현장 — 실내 사진 한 장만 크게 (트럭 사진은 설정에 남겨 두고 화면에서만 뺐다) */
export default function Installs({ installs }: { installs: Profile["installs"] }) {
  const img = installs.images[0];
  if (!img) return null;
  return (
    <section className="mt-14" aria-labelledby="installs-title">
      <SectionTitle id="installs-title">실제 납품 현장</SectionTitle>
      <AssetImage
        src={img.src}
        alt={img.alt}
        sizes="(max-width: 480px) 100vw, 440px"
        className="reveal mt-4 aspect-[4/3] rounded-brand"
      />
      <p className="mt-2 text-sm text-muted">{installs.caption}</p>
    </section>
  );
}
