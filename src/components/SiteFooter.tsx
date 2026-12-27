import Icon from "@/components/Icon";
import type { Profile } from "@/config/profile";

type Props = { contact: Profile["contact"]; business: Profile["business"] };

/** 하단: 전화 버튼 · 이메일 · 사업자 정보 */
export default function SiteFooter({ contact, business }: Props) {
  return (
    <footer className="mx-auto w-full max-w-[480px] px-5 pb-10 pt-14">
      <a
        href={`tel:${contact.phone}`}
        className="flex min-h-[56px] items-center justify-center gap-2 rounded-brand border border-line bg-surface px-4 py-3 font-semibold text-ink transition hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <Icon name="phone" className="h-5 w-5" />
        <span>전화 상담 {contact.phoneLabel}</span>
      </a>
      <p className="mt-2 text-center text-sm text-muted">{contact.hours}</p>

      <a
        href={`mailto:${contact.email}`}
        className="mx-auto mt-2 flex min-h-11 w-fit items-center gap-1.5 px-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
      >
        <Icon name="mail" className="h-4 w-4" />
        {contact.email}
      </a>

      <address className="mt-8 border-t border-line pt-5 text-center text-[13px] not-italic leading-relaxed text-muted">
        {business.name} · 대표 {business.owner} · 사업자등록번호 {business.registrationNo}
        <br />
        {business.address}
        <br />
        제품 사진의 배경은 연출한 이미지입니다
      </address>
    </footer>
  );
}
