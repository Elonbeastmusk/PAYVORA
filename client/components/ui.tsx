import type { ButtonHTMLAttributes, ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "react-router-dom";
import { money, percent } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Asset, Tone } from "@/types";
import { WalletIcon } from "./icons";
import { useFrame } from "./layout";

export const buttonClass = (variant: "primary" | "secondary" = "primary") =>
  cn(
    "flex h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-[14px] text-[14px] font-semibold transition active:scale-[.99] disabled:opacity-45 disabled:active:scale-100",
    variant === "primary" ? "bg-foreground text-background" : "border border-border bg-card",
  );

export function Button({ variant, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  return <button type="button" className={cn(buttonClass(variant), className)} {...props} />;
}

export const cardClass = "rounded-card border border-border bg-card";

const toneClass: Record<Tone, string> = {
  gold: "bg-gold",
  copper: "bg-copper",
  sage: "bg-sage",
  sky: "bg-sky",
  cream: "bg-cream",
  light: "bg-foreground",
};

export function Avatar({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cn("flex size-[38px] shrink-0 items-center justify-center rounded-full text-[13px] font-medium text-background", toneClass[tone], className)}>
      {children}
    </span>
  );
}

export function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("inline-flex h-5 items-center rounded-full px-2 text-[10px] font-semibold text-ink", className)}>{children}</span>;
}

export function AssetRow({ asset, sub }: { asset: Asset; sub: string }) {
  const tone = asset.change > 0 ? "bg-gain" : asset.change < 0 ? "bg-sage text-background" : "bg-sky";
  return (
    <>
      <Avatar tone={asset.tone}>{asset.letter}</Avatar>
      <div className="ml-[11px] min-w-0 flex-1">
        <p className="text-[14px] font-semibold leading-5">{asset.name}</p>
        <p className="text-[12px] leading-[18px] text-muted">{sub}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <p className="text-[14px] font-semibold leading-5">{money(asset.value)}</p>
        <Pill className={tone}>{percent(asset.change)}</Pill>
      </div>
    </>
  );
}

export function AssetCard({ asset, sub, className }: { asset: Asset; sub: string; className?: string }) {
  return (
    <div className={cn(cardClass, "flex h-16 shrink-0 items-center px-[11px]", className)}>
      <AssetRow asset={asset} sub={sub} />
    </div>
  );
}

export function IconCircle({ children }: { children: ReactNode }) {
  return <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-card-strong">{children}</span>;
}

export function Segmented<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" className="flex h-[47px] shrink-0 rounded-full bg-track p-1">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="tab"
          aria-selected={o === value}
          onClick={() => onChange(o)}
          className={cn("flex-1 rounded-full text-[14px] font-semibold", o === value ? "bg-foreground text-background" : "text-muted")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Chip({ active, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "h-[29px] shrink-0 whitespace-nowrap rounded-full border px-[11px] text-[12px]",
        active ? "border-gold bg-gold text-ink" : "border-border bg-card text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({ children, to }: { children: ReactNode; to: string }) {
  return (
    <div className="flex shrink-0 items-center justify-between">
      <h2 className="eyebrow">{children}</h2>
      <Link to={to} className="text-[12.5px] leading-[18px] text-gold">
        See all
      </Link>
    </div>
  );
}

export function EmptyWallet({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn(cardClass, "flex shrink-0 flex-col items-center px-[23px] pb-[29px] text-center", className)}>
      <span className="mt-[15px] flex size-24 items-center justify-center rounded-full bg-card-strong/60 text-copper/50">
        <WalletIcon size={46} strokeWidth={1.1} />
      </span>
      <h3 className="mt-[34px] text-[18px] font-bold leading-6">Your wallet is empty</h3>
      <p className="mt-[14px] max-w-[270px] text-[14px] leading-[21px] text-muted">{text}</p>
      <Link to="/top-up" className={cn(buttonClass(), "mt-[15px]")}>
        Top Up Now
      </Link>
    </div>
  );
}

export const Bone = ({ className }: { className: string }) => (
  <span className={cn("block shrink-0 animate-pulse rounded-full bg-skeleton", className)} />
);

export function Sheet({ open, onOpenChange, title, children }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode }) {
  const frame = useFrame();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={frame}>
        <Dialog.Overlay className="absolute inset-0 z-40 bg-black/50" />
        <Dialog.Content aria-describedby={undefined} className="absolute inset-x-0 bottom-0 z-50 rounded-t-[32px] border border-border bg-background px-5 pb-8 pt-6">
          <Dialog.Title className="mb-4 font-serif text-[18px]">{title}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
