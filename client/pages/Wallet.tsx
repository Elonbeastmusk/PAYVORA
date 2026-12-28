import { Link, useSearchParams } from "react-router-dom";
import { Screen } from "@/components/layout";
import { AssetRow, Bone, buttonClass, cardClass, Chip, EmptyWallet, IconCircle, Pill, Segmented } from "@/components/ui";
import { assets, totalBalance, transactions } from "@/data/mock";
import { useViewState } from "@/hooks/useViewState";
import { money, signedMoney } from "@/lib/format";
import { amountColor, statusClass, transactionIcons } from "@/lib/transactions";
import { cn } from "@/lib/utils";
import type { TransactionType } from "@/types";

const filters: { label: string; type?: TransactionType }[] = [
  { label: "All" },
  { label: "Sent", type: "sent" },
  { label: "Received", type: "received" },
  { label: "Top Up", type: "topup" },
  { label: "Withdraw", type: "withdraw" },
];

export default function Wallet() {
  const { loading, empty } = useViewState("wallet");
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "transactions" ? "Transactions" : "Assets";
  const filter = filters.find((f) => f.label === params.get("filter")) ?? filters[0];
  const list = empty ? [] : transactions.filter((t) => !filter.type || t.type === filter.type);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true });
  };

  if (loading) return <WalletSkeleton />;

  return (
    <Screen nav>
      <h1 className="mt-[9px] shrink-0 font-serif text-[24px] leading-8">Wallet</h1>
      <h2 className="eyebrow mt-[10px] shrink-0 text-[10.5px]">Total balance</h2>
      <p className="mt-1 shrink-0 text-[32px] font-bold leading-10">{money(empty ? 0 : totalBalance)}</p>

      <div className="mt-[13px] shrink-0">
        <Segmented options={["Assets", "Transactions"] as const} value={tab} onChange={(v) => update("tab", v.toLowerCase())} />
      </div>

      {tab === "Assets" ? (
        empty ? (
          <EmptyWallet className="mb-4 mt-[14px] pt-[15px]" text="Top up to get started. Once you have a balance your assets appear here." />
        ) : (
          <div className="shrink-0 pb-4">
            <ul className={cn(cardClass, "mt-[14px] px-[15px] py-[6px]")}>
              {assets.map((asset) => (
                <li key={asset.id} className="flex h-[68px] items-center border-b border-line last:border-0">
                  <AssetRow asset={asset} sub={asset.detail} />
                </li>
              ))}
            </ul>
            <div className="mt-[22px] grid grid-cols-2 gap-[10px]">
              <Link to="/top-up" className={cn(buttonClass(), "rounded-[22px]")}>
                Top Up
              </Link>
              <Link to="/withdraw" className={cn(buttonClass("secondary"), "rounded-[22px]")}>
                Withdraw
              </Link>
            </div>
          </div>
        )
      ) : (
        <div className="shrink-0 pb-4">
          <div className="no-scrollbar -mx-5 mt-[14px] flex gap-1.5 overflow-x-auto px-5">
            {filters.map((f) => (
              <Chip key={f.label} active={f === filter} onClick={() => update("filter", f.label)}>
                {f.label}
              </Chip>
            ))}
          </div>
          <ul className={cn(cardClass, "mt-[14px] px-[15px] py-[6px]")}>
            {list.map((t) => {
              const Icon = transactionIcons[t.type];
              return (
                <li key={t.id} className="border-b border-line last:border-0">
                  <Link to={`/wallet/transaction/${t.id}`} className="flex h-[68px] items-center">
                    <IconCircle>
                      <Icon size={17} strokeWidth={1.7} />
                    </IconCircle>
                    <span className="ml-[11px] min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold leading-5">{t.title}</span>
                      <span className="block text-[12px] leading-[18px] text-muted">{t.time}</span>
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      <span className={cn("text-[14px] font-semibold leading-5", amountColor(t))}>{signedMoney(t.amount)}</span>
                      <Pill className={statusClass[t.status]}>{t.status}</Pill>
                    </span>
                  </Link>
                </li>
              );
            })}
            {!list.length && <li className="py-8 text-center text-[13px] text-muted">No transactions yet</li>}
          </ul>
        </div>
      )}
    </Screen>
  );
}

function WalletSkeleton() {
  return (
    <Screen nav>
      <div role="status" aria-label="Loading" className="shrink-0 pb-4 pt-[3px]">
        <Bone className="h-[26px] w-[120px] !rounded-md" />
        <Bone className="mt-[14px] h-[10px] w-20" />
        <Bone className="mt-[14px] h-8 w-[190px] !rounded-2xl" />
        <Bone className="mt-[30px] h-11 w-full !rounded-card" />
        <ul className={cn(cardClass, "mt-[30px] px-[13px]")}>
          {Array.from({ length: 5 }, (_, i) => (
            <li key={i} className="flex h-[64px] items-center border-b border-line last:border-0">
              <Bone className="size-9" />
              <div className="ml-[11px] flex-1 space-y-1.5">
                <Bone className="h-[10px] w-[110px]" />
                <Bone className="h-2 w-[70px]" />
              </div>
              <div className="flex flex-col items-end space-y-1.5">
                <Bone className="h-[10px] w-[62px]" />
                <Bone className="h-2 w-11" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
