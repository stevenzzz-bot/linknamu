"use client";

import { useEffect, useState } from "react";
import { nextShipment, type ClosedDay, type Shipment } from "@/lib/shipping";

const DAY = ["일", "월", "화", "수", "목", "금", "토"];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 출고 마감 타이머 — 출고일 오후 2시(한국 시간) 전에만 남은 시간을 보여주고,
 * 마감 뒤나 쉬는 날에는 숫자 없이 다음 출고일만 알려준다.
 * 매일 실제 마감 시각 기준이라 들어올 때마다 리셋되는 가짜 타이머가 아니다.
 * 출고일은 일~금. 쉬는 공휴일은 profile.ts 의 closedDays 에 적는다.
 * 도착 통계는 "출고 다음 날" 기준이라, 오늘 출고할 때만 "내일"이라고 말한다.
 */
export default function ShipTimer({ arrival, closedDays }: { arrival: string; closedDays?: ClosedDay[] }) {
  const [s, setS] = useState<Shipment | null>(null);

  useEffect(() => {
    const tick = () => setS(nextShipment(Date.now(), closedDays));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [closedDays]);

  const today = s?.inDays === 0;
  const rule = "오후 2시 전 주문 당일 출고";
  // 시각을 아직 모를 때(화면이 막 열렸을 때)는 언제 봐도 맞는 말만 한다
  const label = !s
    ? rule
    : today
      ? "당일 출고 마감까지"
      : `지금 주문하면 ${s.inDays === 1 ? "내일" : `${DAY[s.wd]}요일`} 출고`;
  // 휴무가 걸린 날에는 도착 통계 대신 휴무 안내를 보여준다
  const detail = !s
    ? `토·공휴일 휴무 · 출고 다음 날 ${arrival}`
    : today
      ? `${rule} · ${s.note ?? `내일 ${arrival}`}`
      : (s.note ?? `출고 다음 날 ${arrival}`);

  return (
    <span className="mt-4 block border-t border-white/15 pt-4" aria-live="off">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-semibold text-white">{label}</span>
        {today && s && (
          <span className="text-xl font-extrabold tabular-nums tracking-[-0.01em] text-white">
            {pad(Math.floor(s.left / 3600))}:{pad(Math.floor((s.left % 3600) / 60))}:{pad(s.left % 60)}
          </span>
        )}
      </span>
      <span className="mt-1 block text-[13px] text-white/65">{detail}</span>
    </span>
  );
}
