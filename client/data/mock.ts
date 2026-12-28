import type { Asset, Contact, GiftCardBrand, Notification, Transaction } from "@/types";

export const user = {
  name: "Alex Mensah",
  initials: "AM",
  email: "alex@payvora.io",
  phone: "+234 802 114 9077",
  otpPhone: "+1 802 114 9077",
  username: "@alexmensah",
  tier: "Tier 2",
};

export const totalBalance = 12480.55;
export const usdAvailable = 1284.2;

export const assets: Asset[] = [
  { id: "usd", name: "US Dollar", symbol: "USD", letter: "$", detail: "USD · Fiat", price: "$1.00", value: 1284.2, change: 0, tone: "gold" },
  { id: "btc", name: "Bitcoin", symbol: "BTC", letter: "B", detail: "BTC · 0.1842", price: "$44,562.10", value: 8204.12, change: 2.3, tone: "copper" },
  { id: "eth", name: "Ethereum", symbol: "ETH", letter: "E", detail: "ETH · 1.902", price: "$1,639.54", value: 3118.4, change: -2.1, tone: "sage" },
  { id: "usdt", name: "Tether", symbol: "USDT", letter: "T", detail: "USDT · 1,158.03", price: "$1.00", value: 1158.03, change: 0, tone: "gold" },
];

export const cryptoAssets = assets.filter((a) => a.id !== "usd");

// Demo address from the design. Replace with a backend-issued address before accepting funds.
export const receiveAddresses: Record<string, string> = {
  btc: "bc1q9x4k2vf7m3t8sn6p0dj5rywe4hqz2",
};

export const transactions: Transaction[] = [
  {
    id: "8f42",
    type: "sent",
    title: "Sent to John D.",
    time: "12 Jul · 14:22",
    amount: -250,
    status: "Completed",
    details: [
      ["Date & time", "12 Jul 2026, 14:22"],
      ["To", "John Doku · @johndoku"],
      ["Asset", "US Dollar (USD)"],
      ["Amount", "$250.00"],
      ["Fee", "$0.25"],
      ["Total deducted", "$250.25"],
      ["Reference", "PYV-8F42-9C1A"],
      ["Note", "Rent share for July"],
    ],
  },
  {
    id: "7a10",
    type: "received",
    title: "Received from Ada",
    time: "11 Jul · 09:05",
    amount: 1200,
    status: "Completed",
    details: [["Date & time", "11 Jul 2026, 09:05"], ["From", "Ada Obi · @adaobi"], ["Asset", "US Dollar (USD)"], ["Amount", "$1,200.00"]],
  },
  {
    id: "6c33",
    type: "topup",
    title: "Top Up · Bank",
    time: "10 Jul · 18:40",
    amount: 500,
    status: "Pending",
    details: [["Date & time", "10 Jul 2026, 18:40"], ["Method", "Bank Transfer"], ["Asset", "US Dollar (USD)"], ["Amount", "$500.00"]],
  },
  {
    id: "5d21",
    type: "giftcard",
    title: "Amazon Gift Card",
    time: "09 Jul · 11:12",
    amount: -100,
    status: "Failed",
    details: [["Date & time", "09 Jul 2026, 11:12"], ["Item", "Amazon Gift Card"], ["Amount", "$100.00"]],
  },
  {
    id: "4b90",
    type: "withdraw",
    title: "Withdraw to GTBank",
    time: "08 Jul · 16:03",
    amount: -820,
    status: "Completed",
    details: [["Date & time", "08 Jul 2026, 16:03"], ["To", "GTBank"], ["Asset", "US Dollar (USD)"], ["Amount", "$820.00"]],
  },
];

export const contacts: Contact[] = [
  { initials: "JD", name: "John Doku", handle: "@johndoku", tone: "sky" },
  { initials: "AO", name: "Ada Obi", handle: "@adaobi", tone: "copper" },
  { initials: "KO", name: "Kwame Osei", handle: "@kwame", tone: "sage" },
];

export const giftCards: GiftCardBrand[] = [
  { name: "Amazon", category: "Shopping", range: "$10–500", tone: "copper" },
  { name: "Steam", category: "Gaming", range: "$20–100", tone: "sage" },
  { name: "Netflix", category: "Entertainment", range: "$15–100", tone: "light" },
  { name: "Google Play", category: "Entertainment", range: "$10–200", tone: "gold" },
  { name: "iTunes", category: "Entertainment", range: "$25–200", tone: "sky" },
  { name: "Xbox", category: "Gaming", range: "$10–100", tone: "cream" },
];

export const notifications: Notification[] = [
  { id: "n1", group: "Today", icon: "received", title: "Money received", body: "Ada Obi sent you $1,200.00 to your USD wallet.", age: "2 M", unread: true },
  { id: "n2", group: "Today", icon: "shield", title: "Identity verified", body: "You’re now Tier 2. Daily send limit raised to $10,000.", age: "1 H", unread: true },
  { id: "n3", group: "Yesterday", icon: "lock", title: "New sign-in detected", body: "A New device signed in from Lagos, Nigeria.", age: "1 D" },
  { id: "n4", group: "Yesterday", icon: "gift", title: "Gift card ready", body: "Your $100 Amazon card is ready.", age: "1 D" },
  { id: "n5", group: "Earlier", icon: "star", title: "You earned $5", body: "Kwame joined with your referral code.", age: "3 D" },
  { id: "n6", group: "Earlier", icon: "download", title: "Withdrawal completed", body: "$820.00 arrived at GTBank ••••4410.", age: "5 D" },
];
