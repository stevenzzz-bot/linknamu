import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  logo: string;
  stats?: { value: string; label: string }[];
};

export default function ProfileHeader({ name, bio, logo, stats = [] }: Props) {
  return (
    <header className="rise mt-5" style={{ "--i": 1 } as React.CSSProperties}>
      <h1 className="flex items-center gap-2">
        <Image src={logo} alt="" width={30} height={28} priority className="h-7 w-auto" />
        <span className="text-[22px] font-extrabold leading-none text-heading">{name}</span>
      </h1>
      <p className="mt-3 text-[17px] font-semibold leading-snug text-ink">{bio}</p>
      {stats.length > 0 && (
        <p className="mt-1 text-[15px] text-muted">
          {stats.map((s, i) => (
            <span key={s.value} className="whitespace-nowrap">
              {i > 0 && <span aria-hidden="true"> · </span>}
              {s.value} {s.label}
            </span>
          ))}
        </p>
      )}
    </header>
  );
}
