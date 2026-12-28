import { describe, expect, it } from "vitest";
import { isEmail, isPhone, money, sanitizeAmount, signedMoney } from "./format";

describe("format", () => {
  it("formats money like the designs", () => {
    expect(money(12480.55)).toBe("$12,480.55");
    expect(signedMoney(-250)).toBe("−$250.00");
    expect(signedMoney(1200)).toBe("+$1,200.00");
  });

  it("sanitizes amounts", () => {
    expect(sanitizeAmount("a1,2.345.6")).toBe("12.34");
  });

  it("validates contact fields", () => {
    expect(isEmail("alex.grey@payvora.com")).toBe(true);
    expect(isEmail("alex@")).toBe(false);
    expect(isPhone("+1 123 456 7890")).toBe(true);
    expect(isPhone("123")).toBe(false);
  });
});
