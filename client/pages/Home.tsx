import { Link } from "react-router-dom";
import { ArrowDownLeft, ArrowDownToLine, ArrowUpRight, Bell, ChevronRight, Plus } from "lucide-react";
import { GiftIcon } from "@/components/icons";
import { Screen } from "@/components/layout";
import { AssetCard, Bone, cardClass, EmptyWallet, Pill, SectionTitle } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { cryptoAssets, totalBalance, user } from "@/data/mock";
import { useViewState } from "@/hooks/useViewState";
import { money } from "@/lib/format";
import { cn } from "@/lib/utils";

const actions = [
  { to: "/send", label: "Send", Icon: ArrowUpRight, needsFunds: true },
  { to: "/receive", label: "Receive", Icon: ArrowDownLeft },
  { to: "/top-up", label: "Top Up", Icon: Plus },
  { to: "/withdraw", label: "Withdraw", Icon: ArrowDownToLine, needsFunds: true },
];

export default function Home() {
  const { loading, empty } = useViewState("home");
  const { allRead } = useApp();

  if (loading) return <HomeSkeleton />;

  return (
    <Screen nav>
      <header className="flex h-[52px] shrink-0 items-center">
        <div className="flex-1">
          <p className="text-[12.5px] leading-[17px] text-muted">Good morning</p>
          <h1 className="text-[18px] font-semibold leading-6">{user.name}</h1>
        </div>
        <Link to="/notifications" aria-label="Notifications" className="relative mr-[14px] mt-[9px]">
          <Bell size={22} strokeWidth={1.7} />
          {!allRead && <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-danger" />}
        </Link>
        <Link to="/profile" aria-label="Profile" className="mt-[9px] flex size-9 items-center justify-center rounded-full border border-foreground/70 bg-copper text-[12px] font-medium text-background">
          {user.initials}
        </Link>
      </header>

      <section className="mt-[10px] shrink-0 rounded-card border border-border bg-card-strong p-[15px] pb-[13px]">
        <h2 className="eyebrow">Total balance</h2>
        <div className="mt-[9px] flex items-center justify-between">
          <p className="text-[36px] font-bold leading-[46px]">{money(empty ? 0 : totalBalance)}</p>
          {!empty && <Pill className="bg-gain">+2.3%</Pill>}
        </div>
        <p className="mt-[6px] text-[12px] leading-[18px] text-muted">+$284.10 in the last 24 hours</p>
        <div className="mt-[15px] grid grid-cols-4">
          {actions.map(({ to, label, Icon, needsFunds }) => {
            const content = (
              <>
                <span className="flex size-12 items-center justify-center rounded-full border border-transparent bg-control dark:border-border">
                  <Icon size={20} strokeWidth={1.7} />
                </span>
                <span className="mt-[11px] text-[12px] leading-4 text-muted">{label}</span>
              </>
            );
            return empty && needsFunds ? (
              <span key={to} aria-disabled="true" className="flex flex-col items-center opacity-35">
                {content}
              </span>
            ) : (
              <Link key={to} to={to} className="flex flex-col items-center">
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      <div className="mt-[21px] shrink-0">
        <SectionTitle to="/wallet">Your assets</SectionTitle>
      </div>

      {empty ? (
        <EmptyWallet className="mb-4 mt-[13px]" text="Top up to start sending, trading and spending." />
      ) : (
        <div className="mt-[13px] shrink-0 space-y-[15px] pb-4">
          {cryptoAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} sub={asset.detail} />
          ))}
          <Link to="/cards" className="flex h-16 items-center rounded-card bg-banner px-[15px] text-ink">
            <GiftIcon size={21} />
            <span className="ml-[13px] flex-1">
              <span className="block text-[14px] font-semibold leading-5">Trade gift cards</span>
              <span className="block text-[12px] leading-[18px]">100+ brands, instant payout</span>
            </span>
            <ChevronRight size={18} />
          </Link>
        </div>
      )}
    </Screen>
  );
}

function HomeSkeleton() {
  return (
    <Screen nav>
      <div role="status" aria-label="Loading" className="shrink-0 pb-4">
        <div className="relative pt-[5px]">
          <Bone className="h-[10px] w-[90px]" />
          <Bone className="mt-[6px] h-4 w-[140px] !rounded-md" />
          <Bone className="absolute right-0 top-[3px] size-9" />
        </div>
        <div className={"mt-4 h-[210px] rounded-card border border-border bg-card-strong px-[19px] pt-[21px]"}>
          <Bone className="h-[10px] w-20" />
          <Bone className="mt-3 h-8 w-[200px] !rounded-2xl" />
          <Bone className="mt-3 h-[10px] w-[150px]" />
          <div className="mt-7 grid grid-cols-4">
            {actions.map((a) => (
              <div key={a.to} className="flex flex-col items-center">
                <Bone className="size-12" />
                <Bone className="mt-[6px] h-2 w-[34px]" />
              </div>
            ))}
          </div>
        </div>
        <Bone className="mt-[14px] h-[10px] w-[90px]" />
        <div className="mt-[14px] space-y-[14px]">
          {cryptoAssets.map((a) => (
            <div key={a.id} className={cn(cardClass, "flex h-16 items-center px-[10px]")}>
              <Bone className="size-[38px]" />
              <div className="ml-[11px] flex-1 space-y-1.5">
                <Bone className="h-[10px] w-20" />
                <Bone className="h-2 w-[110px]" />
              </div>
              <div className="flex flex-col items-end space-y-1.5">
                <Bone className="h-[10px] w-16" />
                <Bone className="h-2 w-10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}
