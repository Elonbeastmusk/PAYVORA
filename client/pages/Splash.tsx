import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { WifiOff } from "lucide-react";
import { Screen } from "@/components/layout";
import { Button } from "@/components/ui";
import { useApp } from "@/context/AppContext";

export function Splash() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    // ?hold keeps the splash on screen for design review.
    if (params.has("hold")) return;
    const timer = window.setTimeout(() => {
      if (!navigator.onLine) return navigate("/offline", { replace: true });
      navigate(localStorage.getItem("payvora-onboarded") ? "/sign-in" : "/onboarding", { replace: true });
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [navigate, params]);

  return (
    <Screen>
      <div className="relative min-h-[560px] flex-1 text-center">
        <div className="absolute inset-x-0 top-[28.3%]">
          <h1 className="font-serif text-[44px] leading-[52px]">PAYVORA</h1>
          <p className="mt-4 text-[16px] leading-6 text-copper">One app. Every asset.</p>
        </div>
        <div className="absolute inset-x-0 top-[76.8%] flex flex-col items-center">
          <svg role="img" aria-label="Loading" className="size-[22px] animate-spin text-gold" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="9.5" stroke="currentColor" strokeWidth="2.5" strokeDasharray="49 11" strokeLinecap="round" />
          </svg>
          {/* Only the dark splash design carries this caption. */}
          <p className="eyebrow mt-4 hidden text-[10px] dark:block">POST /auth/refresh-token</p>
        </div>
      </div>
    </Screen>
  );
}

export function NoConnection() {
  const navigate = useNavigate();
  const { toast } = useApp();

  return (
    <Screen className="text-center">
      <div className="relative flex min-h-[660px] flex-1 flex-col pb-6">
        <h1 className="absolute inset-x-0 top-[24.6%] font-serif text-[38px] leading-[46px]">PAYVORA</h1>
        <div className="absolute inset-x-0 top-[46.8%]">
          <WifiOff size={48} strokeWidth={1.5} className="mx-auto text-copper" />
          <h2 className="mt-[46px] text-[18px] font-semibold leading-6">No connection</h2>
          <p className="mt-[15px] text-[14px] leading-[21px] text-muted">We couldn't reach PAYVORA. Check your network and try again.</p>
        </div>
        <div className="mt-auto space-y-[14px]">
          <Button onClick={() => (navigator.onLine ? navigate("/") : toast("You're still offline."))}>Try Again</Button>
          <Button variant="secondary" onClick={() => navigate("/home")}>
            Continue Offline
          </Button>
        </div>
      </div>
    </Screen>
  );
}
