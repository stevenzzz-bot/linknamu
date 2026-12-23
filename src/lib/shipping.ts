/** 출고 일정 계산 — 모두 한국 시간(UTC+9, 서머타임 없음) 기준 */
const CUTOFF = 14 * 3600; // 오후 2시
const SHIP_DAYS = [0, 1, 2, 3, 4, 5]; // 0=일 … 6=토 (토요일 휴무)

/** 출고를 쉬는 공휴일. date 는 "2026-12-25" 형식, note 는 손님에게 보여줄 말 */
export type ClosedDay = { date: string; note: string };

export type Shipment = {
  /** 오늘 마감까지 남은 초 (오늘 출고할 때만 쓴다) */
  left: number;
  /** 며칠 뒤에 출고되는지 (0 = 오늘) */
  inDays: number;
  /** 출고 요일 (0=일 … 6=토) */
  wd: number;
  /** 휴무 안내 — 출고일 전에 휴무가 끼었거나, 내일이 휴무일 때만 있다 */
  note?: string;
};

/** 지금(now, 밀리초) 주문하면 언제 출고되는지 */
export function nextShipment(now: number, closedDays: ClosedDay[] = []): Shipment {
  /** d일 뒤의 한국 날짜 */
  const day = (d: number) => new Date(now + 9 * 3600_000 + d * 86_400_000);
  const closed = (d: number) => closedDays.find((c) => c.date === day(d).toISOString().slice(0, 10));

  const t = day(0);
  const secs = t.getUTCHours() * 3600 + t.getUTCMinutes() * 60 + t.getUTCSeconds();

  let d = secs < CUTOFF ? 0 : 1;
  while (closed(d) || !SHIP_DAYS.includes(day(d).getUTCDay())) d++;

  let note: string | undefined;
  for (let i = 0; i <= Math.max(d, 1) && !note; i++) note = closed(i)?.note;

  return { left: CUTOFF - secs, inDays: d, wd: day(d).getUTCDay(), note };
}
