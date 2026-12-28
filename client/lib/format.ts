export const money = (n: number) =>
  `$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const signedMoney = (n: number) => `${n < 0 ? "−" : "+"}${money(n)}`;

export const percent = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(1)}%`;

/** Keeps digits and at most one decimal point with two places. */
export const sanitizeAmount = (raw: string) => {
  const [whole, ...rest] = raw.replace(/[^\d.]/g, "").split(".");
  const head = whole.slice(0, 7);
  return rest.length ? `${head}.${rest.join("").slice(0, 2)}` : head;
};

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPhone = (v: string) => /^\+?[\d\s-]{10,}$/.test(v.trim());
export const isStrongPassword = (v: string) => v.length >= 8;
