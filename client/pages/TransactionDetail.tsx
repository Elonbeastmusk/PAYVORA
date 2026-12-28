import { Navigate, useParams } from "react-router-dom";
import { PageHeader, Screen } from "@/components/layout";
import { Button, cardClass, Pill } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { transactions } from "@/data/mock";
import { signedMoney } from "@/lib/format";
import { amountColor, statusClass, transactionIcons } from "@/lib/transactions";
import { cn } from "@/lib/utils";

export default function TransactionDetail() {
  const { id } = useParams();
  const { toast } = useApp();
  const tx = transactions.find((t) => t.id === id);
  if (!tx) return <Navigate to="/wallet?tab=transactions" replace />;
  const Icon = transactionIcons[tx.type];

  const share = async () => {
    const text = [`PAYVORA — ${tx.title} (${tx.status})`, ...tx.details.map(([k, v]) => `${k}: ${v}`)].join("\n");
    try {
      if (navigator.share) await navigator.share({ title: "PAYVORA receipt", text });
      else {
        await navigator.clipboard.writeText(text);
        toast("Receipt copied");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") toast("Couldn't share the receipt.");
    }
  };

  return (
    <Screen>
      <PageHeader title="Transaction" fallback="/wallet?tab=transactions" />
      <div className="shrink-0 pb-[14px]">
        <span className="mx-auto mt-[38px] flex size-24 items-center justify-center rounded-full bg-card-strong">
          <Icon size={36} strokeWidth={1.6} />
        </span>
        <p className={cn("mt-[40px] text-center text-[40px] font-bold leading-[52px]", amountColor(tx))}>{signedMoney(tx.amount)}</p>
        <div className="mt-1 flex justify-center">
          <Pill className={cn("!h-[29px] !px-3 !text-[12.5px]", statusClass[tx.status])}>{tx.status}</Pill>
        </div>
        <dl className={cn(cardClass, "mt-[38px] px-[15px] py-[6px]")}>
          {tx.details.map(([label, value]) => (
            <div key={label} className="flex h-[42px] items-center justify-between gap-3 border-b border-line last:border-0">
              <dt className="text-[12px] text-muted">{label}</dt>
              <dd className="text-right text-[12px] font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Button onClick={share} className="mt-6">
          Share Receipt
        </Button>
        <Button variant="secondary" onClick={() => toast("Issue reporting needs to be connected to your support service.")} className="mt-[14px]">
          Report an Issue
        </Button>
      </div>
    </Screen>
  );
}
