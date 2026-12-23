import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
export function hash(p: string) { const s = randomBytes(16).toString("hex"); return s + ":" + scryptSync(p, s, 32).toString("hex"); }
export function verify(p: string, stored: string) {
  const [s, h] = stored.split(":"); const a = Buffer.from(h, "hex"); const b = scryptSync(p, s, 32);
  return a.length === b.length && timingSafeEqual(a, b);
}
