import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CreditCard } from "lucide-react";
import { BillfoldIcon, GiftIcon } from "@/components/icons";
import { Screen } from "@/components/layout";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const slides = [
  { Icon: BillfoldIcon, title: ["Your wallet,", "upgraded."], body: "Hold fiat and crypto in one beautifully simple app." },
  { Icon: GiftIcon, title: ["Trade gift cards", "instantly."], body: "Buy, sell and trade gift cards from 100+ brands." },
  { Icon: CreditCard, title: ["Spend anywhere", "with virtual cards."], body: "Create virtual cards for safe online payments." },
];

export default function Onboarding() {
  const [params] = useSearchParams();
  const [index, setIndex] = useState(() => Math.min(Math.max(Number(params.get("slide")) - 1 || 0, 0), 2));
  const navigate = useNavigate();
  const { Icon, title, body } = slides[index];
  const last = index === slides.length - 1;

  const remember = () => localStorage.setItem("payvora-onboarded", "1");
  const finish = (to: string) => {
    remember();
    navigate(to);
  };

  return (
    <Screen>
      <div className={cn("relative flex min-h-[660px] flex-1 flex-col", last ? "pb-[19px]" : "pb-[23px]")}>
        <button type="button" onClick={() => finish("/sign-in")} className="self-end text-[14px] leading-[34px] text-muted">
          Skip
        </button>
        <div
          className={cn(
            "mx-auto flex shrink-0 items-center justify-center rounded-full bg-card-strong/40 text-copper/50",
            index === 0 ? "mt-8 size-[200px] dark:size-[230px]" : "mt-8 size-[200px]",
          )}
        >
          <Icon size={index === 0 ? 78 : 76} strokeWidth={1.2} />
        </div>
        <div aria-live="polite" className="absolute inset-x-0 top-[46.3%]">
          <h1 className="font-serif text-[34px] leading-[38px]">
            {title[0]}
            <br />
            {title[1]}
          </h1>
          <p className="mt-[14px] text-[16px] leading-[26px] text-muted">{body}</p>
        </div>
        <div className="absolute left-0 top-[71.7%] flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={cn("h-2 rounded-full", i === index ? "w-[22px] bg-gold" : "w-2 bg-foreground/25")}
            />
          ))}
        </div>
        <div className="mt-auto">
          <Button onClick={() => (last ? finish("/sign-up") : setIndex(index + 1))}>{last ? "Get Started" : "Next"}</Button>
          {last && (
            <p className="mt-4 text-center text-[12.5px] leading-4 text-muted">
              Already have an account?
              <Link to="/sign-in" onClick={remember} className="ml-2 text-gold">
                Sign In
              </Link>
            </p>
          )}
        </div>
      </div>
    </Screen>
  );
}
