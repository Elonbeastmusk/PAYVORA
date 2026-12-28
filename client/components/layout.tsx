import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { CardsIcon, HomeIcon, ProfileIcon, TradeIcon, WalletIcon } from "./icons";

/** Lets sheets portal inside the phone frame rather than over the whole page. */
const FrameContext = createContext<HTMLElement | null>(null);
export const useFrame = () => useContext(FrameContext);

export function DeviceFrame({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, message } = useApp();
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);

  return (
    <div className="flex min-h-dvh items-center justify-center sm:p-4">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        className="fixed right-6 top-6 hidden size-11 items-center justify-center rounded-full border border-foreground/15 sm:flex"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div
        ref={setFrame}
        className="aurora relative flex h-dvh w-full flex-col overflow-hidden sm:h-[min(812px,calc(100dvh-32px))] sm:w-[375px] sm:rounded-[44px] sm:shadow-2xl sm:ring-1 sm:ring-foreground/10"
      >
        <StatusBar />
        <FrameContext.Provider value={frame}>{children}</FrameContext.Provider>
        <div role="status" className="pointer-events-none absolute inset-x-5 bottom-24 z-50 flex justify-center">
          {message && (
            <p className="rounded-card bg-foreground px-4 py-3 text-center text-[13px] font-medium text-background shadow-lg">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Mock phone status bar in the framed view; real phones show their own. */
function StatusBar() {
  return (
    <>
      <div className="h-[max(env(safe-area-inset-top),8px)] shrink-0 sm:hidden" />
      <div aria-hidden="true" className="hidden h-11 shrink-0 items-center justify-between px-5 pt-[5px] sm:flex">
        <span className="text-[15px] font-medium">9:41</span>
        <svg width="68" height="12" viewBox="0 0 68 12" fill="currentColor">
          <rect y="7.5" width="3" height="4" rx="1" />
          <rect x="4.7" y="5.3" width="3" height="6.2" rx="1" />
          <rect x="9.4" y="2.8" width="3" height="8.7" rx="1" />
          <rect x="14.1" width="3" height="11.5" rx="1" />
          <path d="M30 .6c3 0 5.8 1.2 7.9 3.1l-1.4 1.5A9.4 9.4 0 0 0 30 2.7c-2.5 0-4.8 1-6.5 2.5l-1.4-1.5A11.5 11.5 0 0 1 30 .6Zm0 3.7c2 0 3.8.8 5.1 2l-1.5 1.5a5.2 5.2 0 0 0-7.2 0l-1.5-1.5a7.3 7.3 0 0 1 5.1-2Zm0 3.7c.9 0 1.7.3 2.3.9L30 11.4l-2.3-2.5c.6-.6 1.4-.9 2.3-.9Z" />
          <rect x="43.5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45" />
          <rect x="45" y="2" width="18" height="8" rx="1.8" />
          <path d="M66 4v4c.8-.3 1.4-1.1 1.4-2S66.8 4.3 66 4Z" opacity=".5" />
        </svg>
      </div>
    </>
  );
}

const tabs = [
  { to: "/home", label: "Home", Icon: HomeIcon },
  { to: "/wallet", label: "Wallet", Icon: WalletIcon },
  { to: "/trade", label: "Trade", Icon: TradeIcon },
  { to: "/cards", label: "Cards", Icon: CardsIcon },
  { to: "/profile", label: "Profile", Icon: ProfileIcon },
];

function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="flex h-[calc(80px+env(safe-area-inset-bottom))] shrink-0 items-start rounded-t-[32px] border border-b-0 border-border bg-nav px-[10px] pt-[14px]">
      {tabs.map(({ to, label, Icon }) => {
        const active = pathname.startsWith(to);
        return (
          <Link
            key={to}
            to={to}
            aria-current={active ? "page" : undefined}
            className={cn("flex flex-1 flex-col items-center", active ? "text-nav-active" : "text-nav-idle")}
          >
            <Icon size={23} />
            <span className={cn("mt-[5px] text-[10.5px] leading-[14px]", active && "font-semibold")}>{label}</span>
            <span className={cn("mt-1 h-[3px] w-[6px] rounded-full", active && "bg-current")} />
          </Link>
        );
      })}
    </nav>
  );
}

export function Screen({ children, nav, className }: { children: ReactNode; nav?: boolean; className?: string }) {
  return (
    <>
      <main className={cn("no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto px-5", className)}>{children}</main>
      {nav && <BottomNav />}
    </>
  );
}

export function BackButton({ fallback }: { fallback: string }) {
  const navigate = useNavigate();
  const { key } = useLocation();
  return (
    <button type="button" onClick={() => (key === "default" ? navigate(fallback) : navigate(-1))} aria-label="Go back" className="-m-2 p-2">
      <ArrowLeft size={22} strokeWidth={1.8} />
    </button>
  );
}

export function PageHeader({ title, fallback, action }: { title: string; fallback: string; action?: ReactNode }) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-3">
      <BackButton fallback={fallback} />
      <h1 className="flex-1 font-serif text-[18px]">{title}</h1>
      {action}
    </header>
  );
}
