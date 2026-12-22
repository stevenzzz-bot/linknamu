import Icon from "@/components/Icon";
import type { SocialItem } from "@/config/profile";

/** SNS 아이콘 한 줄 (가운데 정렬). /go 를 거치므로 클릭 수도 집계된다. */
export default function SocialLinks({ socials }: { socials: SocialItem[] }) {
  if (socials.length === 0) return null;
  return (
    <div className="mt-16 text-center">
      <p
        lang="en"
        className="font-serif text-[26px] italic leading-tight text-heading"
      >
        My Chair, My Pride.
      </p>
      <p className="mt-2 text-[15px] text-muted">
        매일의 자리 이야기는 인스타그램·스레드에서
      </p>
      <ul className="mt-5 flex justify-center gap-3" aria-label="SNS">
        {socials.map((s) => (
          <li key={s.id}>
            <a
              href={`/go/${encodeURIComponent(s.id)}`}
              target="_blank"
              rel="nofollow noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <Icon name={s.icon} className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
