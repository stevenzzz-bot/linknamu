/**
 * 유입 경로(from) — 링크 주소 뒤에 ?from=insta 처럼 붙여 어디서 왔는지 구분한다.
 * 목록에 없는 값도 형식만 맞으면 그대로 집계된다(통계 화면에 코드 그대로 표시).
 * 예: 스레드 12/27 글은 ?from=th1227, 학원 제안서 QR 은 ?from=academy
 */
export const SOURCE_LABELS: Record<string, string> = {
  insta: "인스타그램",
  threads: "스레드",
  youtube: "유튜브",
  kakao: "카톡 공유",
  card: "명함 QR",
  store: "매장 QR",
  box: "택배 박스 QR",
  site: "납품 현장 QR",
  academy: "학원 제안서 QR",
  thnew: "스레드 신제품 글",
  tistory: "티스토리",
  letter: "우편 제안서 QR",
  direct: "직접·기타",
};

/** 통계 화면에 보여줄 이름. th1227 은 "스레드 12/27 글" */
export function sourceLabel(src: string): string {
  const th = /^th(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.exec(src);
  if (th) return `스레드 ${Number(th[1])}/${Number(th[2])} 글`;
  return Object.hasOwn(SOURCE_LABELS, src) ? SOURCE_LABELS[src] : src;
}

export function normalizeSource(value: string | null | undefined): string {
  const v = (value ?? "").trim().toLowerCase();
  // "constructor" 처럼 자바스크립트가 이미 쓰는 이름은 통계 화면을 망가뜨리므로 받지 않는다
  return /^[a-z0-9_-]{1,20}$/.test(v) && !(v in {}) ? v : "direct";
}

/**
 * 사람이 아닌 방문(검색 로봇·링크 미리보기 수집기·스크립트)은 집계하지 않는다.
 * 카카오톡 인앱 브라우저(UA 에 KAKAOTALK)는 사람이므로 걸리지 않게 'kakaotalk-scrap' 만 막는다.
 */
const BOT_UA =
  /bot|crawl|spider|slurp|scrap|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|curl|wget|python|httpclient|axios|node-fetch/i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_UA.test(userAgent);
}
