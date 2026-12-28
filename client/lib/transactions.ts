import { ArrowDownLeft, ArrowDownToLine, ArrowUpRight, Plus } from "lucide-react";
import type { ElementType } from "react";
import { GiftIcon } from "@/components/icons";
import type { Transaction, TransactionStatus, TransactionType } from "@/types";

export const transactionIcons: Record<TransactionType, ElementType> = {
  sent: ArrowUpRight,
  received: ArrowDownLeft,
  topup: Plus,
  giftcard: GiftIcon,
  withdraw: ArrowDownToLine,
};

export const statusClass: Record<TransactionStatus, string> = {
  Completed: "bg-gold",
  Pending: "bg-cream",
  Failed: "bg-danger",
};

export const amountColor = (t: Transaction) => (t.amount < 0 ? "text-copper" : "text-gold");
