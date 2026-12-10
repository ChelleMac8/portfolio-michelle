const day = 86_400_000;

export const validityLabels = {
  valid: "Dentro da validade",
  expiring: "A expirar",
  expired: "Expirado",
  unknown: "Validade não indicada",
} as const;

export function certificateValidity(expires?: string, now = new Date()): keyof typeof validityLabels {
  if (!expires || !/^\d{4}-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/.test(expires)) {
    return "unknown";
  }

  const [year, month, date] = expires.split("-").map(Number);
  const start = Date.UTC(year, month - 1, date ?? 1);
  if (date !== undefined && new Date(start).getUTCDate() !== date) return "unknown";

  // A month-only expiry is a window. It can enter the warning period on its
  // first day, but only counts as elapsed once the whole month has passed.
  const end = date === undefined ? Date.UTC(year, month, 1) : start + day;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  if (today >= end) return "expired";
  return start <= today + 90 * day ? "expiring" : "valid";
}
