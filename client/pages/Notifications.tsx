import { ArrowDownLeft, ArrowDownToLine, Lock, Shield, Star } from "lucide-react";
import { GiftIcon } from "@/components/icons";
import { PageHeader, Screen } from "@/components/layout";
import { cardClass, IconCircle } from "@/components/ui";
import { useApp } from "@/context/AppContext";
import { notifications } from "@/data/mock";
import { cn } from "@/lib/utils";

const icons = { received: ArrowDownLeft, shield: Shield, lock: Lock, gift: GiftIcon, star: Star, download: ArrowDownToLine };
const groups = [
  { name: "Today", spacing: "" },
  { name: "Yesterday", spacing: "mt-[14px]" },
  { name: "Earlier", spacing: "mt-[30px]" },
];

export default function Notifications() {
  const { allRead, markAllRead } = useApp();

  return (
    <Screen>
      <PageHeader
        title="Notifications"
        fallback="/home"
        action={
          <button type="button" onClick={markAllRead} className="text-[12px] text-gold">
            Mark all read
          </button>
        }
      />
      <div className="shrink-0 pb-6 pt-[14px]">
        {groups.map(({ name, spacing }) => (
          <section key={name} className={spacing}>
            <h2 className="eyebrow text-[10px]">{name}</h2>
            <ul className={cn(cardClass, "mt-[13px] px-[13px]")}>
              {notifications
                .filter((n) => n.group === name)
                .map((n) => {
                  const Icon = icons[n.icon];
                  return (
                    <li key={n.id} className="flex border-b border-line py-[14px] last:border-0">
                      <IconCircle>
                        <Icon size={16} strokeWidth={1.7} />
                      </IconCircle>
                      <div className="ml-[11px] min-w-0 flex-1">
                        <p className="text-[14px] font-semibold leading-5">{n.title}</p>
                        <p className="max-w-[235px] text-[12px] leading-4 text-muted">{n.body}</p>
                      </div>
                      {/* The design insets the gift card timestamp from the edge. */}
                      <div className={cn("flex shrink-0 flex-col items-end gap-2", n.id === "n4" && "mr-[51px]")}>
                        <span className="text-[9.5px] font-semibold text-muted">{n.age}</span>
                        {n.unread && !allRead && <span role="img" aria-label="Unread" className="size-2 rounded-full bg-gold" />}
                      </div>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </Screen>
  );
}
