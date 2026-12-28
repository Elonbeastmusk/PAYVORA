import { useState, type ReactNode } from "react";
import { Check, ChevronRight, CircleAlert, Copy, CreditCard, Landmark, Search } from "lucide-react";
import { PageHeader, Screen } from "@/components/layout";
import { QrCode } from "@/components/QrCode";
import { Avatar, Button, cardClass, Chip, Sheet } from "@/components/ui";
import { NOT_DESIGNED, useApp } from "@/context/AppContext";
import { assets, contacts, receiveAddresses, usdAvailable, user } from "@/data/mock";
import { money, sanitizeAmount } from "@/lib/format";
import { cn } from "@/lib/utils";
import { payments } from "@/services/api";

/** Surfaces the integration-point error instead of pretending the transfer worked. */
function useSubmit() {
  const { toast } = useApp();
  return (action: () => Promise<unknown>) => action().catch((e: Error) => toast(e.message));
}

export function Send() {
  const { toast } = useApp();
  const submit = useSubmit();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const needle = query.trim().toLowerCase();
  const matches = contacts.filter((c) => `${c.name} ${c.handle}`.toLowerCase().includes(needle));
  const recipient = selected ?? (needle.length >= 4 && !matches.length ? query.trim() : null);

  return (
    <Screen>
      <PageHeader title="Send" fallback="/home" />
      <label className="mt-[30px] flex h-[52px] shrink-0 items-center gap-[10px] rounded-card border-2 border-gold px-4">
        <Search size={18} className="text-gold" />
        <span className="sr-only">Recipient</span>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
          }}
          placeholder="Username, phone or address"
          className="min-w-0 flex-1 text-[14px]"
        />
        <button type="button" aria-label="Scan QR code" onClick={() => toast("QR scanning needs camera integration.")}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <rect x="1" y="1" width="6" height="6" rx="2" />
            <rect x="11" y="1" width="6" height="6" rx="2" />
            <rect x="1" y="11" width="6" height="6" rx="2" />
            <path d="M11 11h2v2M17 11v3M11 17h2M16.5 17h.5" />
          </svg>
        </button>
      </label>

      <h2 className="eyebrow mt-[32px] shrink-0">Recent</h2>
      {matches.length ? (
        <ul className={cn(cardClass, "mt-[13px] shrink-0 px-[13px] py-[3px]")}>
          {matches.map((c) => (
            <li key={c.handle} className="border-b border-line last:border-0">
              <button type="button" aria-pressed={selected === c.handle} onClick={() => setSelected(c.handle)} className="flex h-[62px] w-full items-center text-left">
                <Avatar tone={c.tone} className="!text-[12px]">
                  {c.initials}
                </Avatar>
                <span className="ml-[11px] flex-1">
                  <span className="block text-[14px] font-semibold leading-5">{c.name}</span>
                  <span className="block text-[12px] leading-[18px] text-muted">{c.handle}</span>
                </span>
                {selected === c.handle ? <Check size={17} className="text-gold" /> : <ChevronRight size={17} className="text-muted" />}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-[13px] text-muted">No recent recipients match.</p>
      )}

      <div className="mt-auto shrink-0 pb-[66px] pt-6">
        <Button disabled={!recipient} onClick={() => submit(() => payments.send(recipient))}>
          Continue
        </Button>
      </div>
    </Screen>
  );
}

function CopyRow({ label, value, className }: { label: string; value: string; className: string }) {
  const { toast } = useApp();
  return (
    <div className="flex h-[60px] items-center gap-2 border-b border-line last:border-0">
      <div className="min-w-0 flex-1">
        <p className="eyebrow text-[10px]">{label}</p>
        <p className={cn("truncate leading-5", className)}>{value}</p>
      </div>
      <button
        type="button"
        aria-label={`Copy ${label.toLowerCase()}`}
        onClick={() => navigator.clipboard.writeText(value).then(() => toast("Copied"), () => toast("Couldn't access the clipboard."))}
        className="-mr-1 p-1 text-gold"
      >
        <Copy size={17} />
      </button>
    </div>
  );
}

export function Receive() {
  const { toast } = useApp();
  const [assetId, setAssetId] = useState("btc");
  const [picking, setPicking] = useState(false);
  const asset = assets.find((a) => a.id === assetId);
  const address = receiveAddresses[asset.id];

  const copy = () =>
    navigator.clipboard.writeText(address ?? user.username).then(
      () => toast(address ? "Address copied" : "Username copied"),
      () => toast("Couldn't access the clipboard."),
    );

  const share = async () => {
    if (!navigator.share) return copy();
    await navigator.share({ text: `Send me ${asset.symbol}: ${address ?? user.username}` }).catch(() => undefined);
  };

  return (
    <Screen>
      <PageHeader title="Receive" fallback="/home" />
      <button type="button" onClick={() => setPicking(true)} className={cn(cardClass, "mt-[30px] flex h-[52px] shrink-0 items-center px-[13px]")}>
        <Avatar tone={asset.tone} className="!size-7">
          {asset.letter}
        </Avatar>
        <span className="ml-[10px] flex-1 text-left text-[14px] font-semibold">
          {asset.name} · {asset.symbol}
        </span>
        <ChevronRight size={17} className="text-muted" />
      </button>

      <div className="mx-auto mt-8 flex size-[212px] shrink-0 items-center justify-center rounded-card bg-white">
        {address ? (
          <QrCode className="size-[173px]" />
        ) : (
          <p className="px-6 text-center text-[13px] text-neutral-600">No {asset.symbol} address yet. Connect your wallet service to generate one.</p>
        )}
      </div>

      <div className={cn(cardClass, "mt-8 shrink-0 px-[15px] py-1")}>
        {address && <CopyRow label={`Your ${asset.symbol} address`} value={address} className="font-mono text-[11px]" />}
        <CopyRow label="Or send to username" value={user.username} className="text-[14px] font-semibold" />
      </div>

      <div className="mt-[37px] flex shrink-0 gap-[11px] rounded-card bg-gain px-[14px] py-[11px] text-ink">
        <CircleAlert size={16} className="shrink-0" />
        <p className="text-[12px] leading-[17px]">
          Only send {asset.name} ({asset.symbol}) to this address. Any other asset will be permanently lost.
        </p>
      </div>

      <div className="mt-10 grid shrink-0 grid-cols-2 gap-[10px] pb-6">
        <Button className="rounded-[22px]" onClick={copy}>
          Copy
        </Button>
        <Button variant="secondary" className="rounded-[22px]" onClick={share}>
          Share
        </Button>
      </div>

      <Sheet open={picking} onOpenChange={setPicking} title="Choose asset">
        {assets.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => {
              setAssetId(a.id);
              setPicking(false);
            }}
            className="flex h-14 w-full items-center gap-3 border-b border-line text-left last:border-0"
          >
            <Avatar tone={a.tone} className="!size-8">
              {a.letter}
            </Avatar>
            <span className="flex-1 text-[14px] font-semibold">
              {a.name} · {a.symbol}
            </span>
            {a.id === assetId && <Check size={17} className="text-gold" />}
          </button>
        ))}
      </Sheet>
    </Screen>
  );
}

function AmountInput({ value, onChange, children }: { value: string; onChange: (v: string) => void; children?: ReactNode }) {
  return (
    <label className="flex shrink-0 cursor-text flex-col items-center justify-center rounded-card border-2 border-gold">
      <span className="flex items-baseline justify-center gap-2">
        <span className="text-[32px] font-bold text-muted">$</span>
        <input
          aria-label="Amount in US dollars"
          inputMode="decimal"
          value={value}
          placeholder="0.00"
          onChange={(e) => onChange(sanitizeAmount(e.target.value))}
          onBlur={() => value && onChange((Number(value) || 0).toFixed(2))}
          style={{ width: `${Math.max(value.length, 4) * 0.66}em` }}
          className="max-w-[260px] text-[40px] font-bold leading-[52px]"
        />
      </span>
      {children}
    </label>
  );
}

const methods = [
  { id: "bank", Icon: Landmark, name: "Bank Transfer", fee: "Free: 1–2 hours", note: "Manual confirm once you’ve sent it" },
  { id: "card", Icon: CreditCard, name: "Card Payment", fee: "1.5% fee: Instant", note: "Instant, may need 3-D Secure" },
] as const;

export function TopUp() {
  const submit = useSubmit();
  const [amount, setAmount] = useState("500.00");
  const [method, setMethod] = useState<"bank" | "card">("bank");

  return (
    <Screen>
      <PageHeader title="Top Up" fallback="/home" />
      <div className="mt-[30px] grid h-[98px] shrink-0">
        <AmountInput value={amount} onChange={setAmount} />
      </div>
      <div className="mt-[13px] grid shrink-0 grid-cols-4 gap-2">
        {[100, 250, 500, 1000].map((n) => (
          <Chip key={n} active={Number(amount) === n} onClick={() => setAmount(n.toFixed(2))} className="!h-[33px]">
            ${n.toLocaleString("en-US")}
          </Chip>
        ))}
      </div>

      <h2 className="eyebrow mt-[35px] shrink-0">How do you want to pay?</h2>
      <div role="radiogroup" className="mt-[13px] shrink-0 space-y-[14px]">
        {methods.map(({ id, Icon, name, fee, note }) => {
          const active = method === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setMethod(id)}
              className={cn("flex h-[68px] w-full items-start rounded-card border px-[16px] pt-[9px] text-left", active ? "border-gold bg-card-strong/50" : "border-border bg-card")}
            >
              <Icon size={19} strokeWidth={1.6} className={cn("mt-[5px]", active && "text-gold")} />
              <span className="ml-[13px] flex-1">
                <span className="block text-[14px] font-semibold leading-[18px]">{name}</span>
                <span className="block text-[10.5px] leading-4 text-copper">{fee}</span>
                <span className="block text-[10.5px] leading-4 text-muted">{note}</span>
              </span>
              {active && (
                <span className="mt-[13px] flex size-[22px] items-center justify-center rounded-full bg-gold text-ink">
                  <Check size={14} strokeWidth={2.5} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="shrink-0 pb-6 pt-[73px]">
        <Button disabled={!(Number(amount) > 0)} onClick={() => submit(() => payments.topUp(Number(amount), method))}>
          Continue
        </Button>
      </div>
    </Screen>
  );
}

const FEE = 1.5;

export function Withdraw() {
  const { toast } = useApp();
  const submit = useSubmit();
  const [amount, setAmount] = useState("820.00");
  const [picking, setPicking] = useState(false);
  const value = Number(amount) || 0;
  const tooMuch = value > usdAvailable;

  return (
    <Screen>
      <PageHeader title="Withdraw" fallback="/home" />
      <div className="mt-[30px] flex h-16 shrink-0 items-start rounded-card border border-border bg-card-strong px-[15px] pt-[14px]">
        <Landmark size={19} strokeWidth={1.6} />
        <div className="ml-3 flex-1">
          <p className="text-[14px] font-semibold leading-5">GTBank ••••6789</p>
          <p className="text-[10px] leading-4 text-muted">ALEX MENSAH · Main account</p>
        </div>
        <button type="button" onClick={() => setPicking(true)} className="mt-2 text-[12px] text-gold">
          Change
        </button>
      </div>

      <div className="mt-4 grid h-[123px] shrink-0">
        <AmountInput value={amount} onChange={setAmount}>
          <span className={cn("mt-[6px] text-[12px] leading-4", tooMuch ? "text-danger" : "text-muted")}>
            {tooMuch ? "Exceeds available " : "Available "}
            <span className="ml-0.5">{money(usdAvailable)}</span>
          </span>
        </AmountInput>
      </div>
      <button type="button" onClick={() => setAmount(usdAvailable.toFixed(2))} className="ml-auto mt-4 shrink-0 text-[12px] leading-[18px] text-gold">
        Use Max
      </button>

      <dl className={cn(cardClass, "mt-[15px] shrink-0 px-[15px] py-[9px]")}>
        {[
          ["Amount", money(value)],
          ["Withdrawal fee", money(FEE)],
          ["You'll receive", money(Math.max(value - FEE, 0))],
          ["Arrives", "2–3 business days"],
        ].map(([label, text], i) => (
          <div key={label} className={cn("flex h-[30px] items-center justify-between", i !== 2 && "text-muted")}>
            <dt className={i === 2 ? "text-[14px] font-semibold" : "text-[12px]"}>{label}</dt>
            <dd className="text-[13.5px] font-semibold">{text}</dd>
          </div>
        ))}
      </dl>

      <div className="shrink-0 pb-6 pt-[38px]">
        <Button disabled={!(value > FEE) || tooMuch} onClick={() => submit(() => payments.withdraw(value))}>
          Continue
        </Button>
      </div>

      <Sheet open={picking} onOpenChange={setPicking} title="Linked banks">
        <button type="button" onClick={() => setPicking(false)} className="flex h-14 w-full items-center gap-3 text-left">
          <Landmark size={19} />
          <span className="flex-1 text-[14px] font-semibold">GTBank ••••6789</span>
          <Check size={17} className="text-gold" />
        </button>
        <Button variant="secondary" className="mt-3" onClick={() => toast(NOT_DESIGNED)}>
          Link another bank
        </Button>
      </Sheet>
    </Screen>
  );
}
