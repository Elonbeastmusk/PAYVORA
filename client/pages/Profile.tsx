import type { ElementType, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronRight, CircleHelp, Globe, Landmark, Lock, LogOut, Moon, Shield, Smartphone, Star, User } from "lucide-react";
import { FaceIdIcon } from "@/components/icons";
import { Screen } from "@/components/layout";
import { cardClass, Pill } from "@/components/ui";
import { NOT_DESIGNED, useApp } from "@/context/AppContext";
import { user } from "@/data/mock";
import { cn } from "@/lib/utils";

interface Row {
  label: string;
  Icon: ElementType;
  trailing: ReactNode;
  onClick?: () => void;
}

const chevron = <ChevronRight size={16} className="text-muted" />;
const note = (text: string) => <span className="text-[12px] text-muted">{text}</span>;

export default function Profile() {
  const navigate = useNavigate();
  const { theme, toggleTheme, toast } = useApp();

  const sections: { title: string; rows: Row[] }[] = [
    {
      title: "Account",
      rows: [
        { label: "Edit Profile", Icon: User, trailing: chevron },
        { label: "KYC Verification", Icon: Shield, trailing: <Pill className="bg-gold">Verified</Pill> },
        { label: "Linked Banks", Icon: Landmark, trailing: note("1") },
      ],
    },
    {
      title: "Security",
      rows: [
        { label: "Change PIN", Icon: Lock, trailing: chevron },
        { label: "Biometrics & 2FA", Icon: FaceIdIcon, trailing: chevron },
        { label: "Active Sessions", Icon: Smartphone, trailing: note("3") },
      ],
    },
    {
      title: "Preferences",
      rows: [
        { label: "Notifications", Icon: Bell, trailing: chevron, onClick: () => navigate("/notifications") },
        { label: "Currency & Language", Icon: Globe, trailing: note("USD · EN") },
        { label: "Appearance", Icon: Moon, trailing: note(theme === "dark" ? "Dark" : "Light"), onClick: toggleTheme },
      ],
    },
    {
      title: "More",
      rows: [
        { label: "Referral & Rewards", Icon: Star, trailing: <Pill className="bg-gold">$15 earned</Pill> },
        { label: "Support", Icon: CircleHelp, trailing: chevron },
      ],
    },
  ];

  return (
    <Screen nav>
      <section className="mt-[2px] flex h-[204px] shrink-0 flex-col items-center rounded-[22px] border border-border bg-card-strong pt-[19px]">
        <span className="flex size-[74px] items-center justify-center rounded-full bg-copper text-[24px] font-semibold text-background">{user.initials}</span>
        <h1 className="mt-[10px] text-[18px] font-bold leading-6">{user.name}</h1>
        <p className="mt-[5px] text-[12px] leading-[18px] text-muted">
          {user.email} · {user.phone}
        </p>
        <Pill className="mt-[7px] !h-[27px] bg-gold !px-[11px] !text-[12px]">{user.tier}</Pill>
      </section>

      {sections.map(({ title, rows }, i) => (
        <section key={title} className={cn("shrink-0", i ? "mt-4" : "mt-[24px]")}>
          <h2 className="eyebrow text-[10px]">{title}</h2>
          <ul className={cn(cardClass, "mt-[11px] px-[15px]")}>
            {rows.map(({ label, Icon, trailing, onClick }) => (
              <li key={label} className="border-b border-line last:border-0">
                <button type="button" onClick={onClick ?? (() => toast(NOT_DESIGNED))} className="flex h-[46px] w-full items-center text-left">
                  <Icon size={17} strokeWidth={1.7} />
                  <span className="ml-[10px] flex-1 text-[14px]">{label}</span>
                  {trailing}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="shrink-0 pb-[30px] pt-4">
        <button type="button" onClick={() => navigate("/sign-in")} className={cn(cardClass, "flex h-[47px] w-full items-center justify-center gap-[10px] text-[14px] font-semibold text-danger")}>
          <LogOut size={17} />
          Log Out
        </button>
      </div>
    </Screen>
  );
}
