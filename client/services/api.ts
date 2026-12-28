/**
 * Integration points for a real backend. Money-moving calls deliberately reject
 * until implemented, so the UI never reports a transaction that did not happen.
 */
export class NotConnectedError extends Error {
  constructor(service: string) {
    super(`${service} isn't connected yet. No money has moved.`);
  }
}

export const payments = {
  async send(_recipient: string): Promise<never> {
    throw new NotConnectedError("Sending");
  },
  async topUp(_amount: number, _method: "bank" | "card"): Promise<never> {
    throw new NotConnectedError("Top up");
  },
  async withdraw(_amount: number): Promise<never> {
    throw new NotConnectedError("Withdrawals");
  },
};

/** Demo authentication only: replace with real calls (e.g. POST /auth/login). */
export const auth = {
  async signIn(email: string, password: string): Promise<boolean> {
    return email.includes("@") && password.length >= 8;
  },
  async verifyOtp(code: string): Promise<boolean> {
    return /^\d{6}$/.test(code);
  },
};
