export type Tone = "gold" | "copper" | "sage" | "sky" | "cream" | "light";

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  letter: string;
  detail: string;
  price: string;
  value: number;
  change: number;
  tone: Tone;
}

export type TransactionType = "sent" | "received" | "topup" | "giftcard" | "withdraw";
export type TransactionStatus = "Completed" | "Pending" | "Failed";

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  time: string;
  amount: number;
  status: TransactionStatus;
  details: [label: string, value: string][];
}

export interface Contact {
  initials: string;
  name: string;
  handle: string;
  tone: Tone;
}

export interface GiftCardBrand {
  name: string;
  category: "Gaming" | "Food" | "Shopping" | "Entertainment";
  range: string;
  tone: Tone;
}

export interface Notification {
  id: string;
  group: "Today" | "Yesterday" | "Earlier";
  icon: "received" | "shield" | "lock" | "gift" | "star" | "download";
  title: string;
  body: string;
  age: string;
  unread?: boolean;
}
