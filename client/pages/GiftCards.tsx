import { useState } from "react";
import { Search } from "lucide-react";
import { Screen } from "@/components/layout";
import { Avatar, cardClass, Chip, Pill, Segmented } from "@/components/ui";
import { NOT_DESIGNED, useApp } from "@/context/AppContext";
import { giftCards } from "@/data/mock";
import { cn } from "@/lib/utils";

const categories = ["All", "Gaming", "Food", "Shopping", "Entertainment"] as const;

export default function GiftCards() {
  const { toast } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const results = giftCards.filter(
    (g) => (category === "All" || g.category === category) && g.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Screen nav>
      <h1 className="mt-1 shrink-0 font-serif text-[24px] leading-8">Gift Cards</h1>
      <div className="mt-7 shrink-0">
        <Segmented options={["Buy", "Sell", "My Cards"] as const} value="Buy" onChange={(v) => v !== "Buy" && toast(NOT_DESIGNED)} />
      </div>
      <label className={cn(cardClass, "mt-[14px] flex h-12 shrink-0 items-center gap-[10px] px-[14px] focus-within:border-gold")}>
        <Search size={17} className="text-muted" />
        <span className="sr-only">Search brands</span>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search 100+ brands" className="min-w-0 flex-1 text-[16px]" />
      </label>
      <div className="no-scrollbar -mx-5 mt-4 flex shrink-0 gap-1.5 overflow-x-auto pl-5">
        {categories.map((c) => (
          <Chip key={c} active={c === category} onClick={() => setCategory(c)}>
            {c}
          </Chip>
        ))}
      </div>
      <ul className="mt-4 grid shrink-0 grid-cols-3 gap-[11px] pb-4">
        {results.map((g) => (
          <li key={g.name}>
            <button
              type="button"
              onClick={() => toast(`${g.name} checkout isn't part of the current designs yet.`)}
              className={cn(cardClass, "flex h-[133px] w-full flex-col items-center pt-[14px]")}
            >
              <Avatar tone={g.tone} className="!size-[52px] !text-[18px] !font-semibold">
                {g.name[0].toUpperCase()}
              </Avatar>
              <span className="mt-[7px] text-[12px] leading-[18px]">{g.name}</span>
              <Pill className="mt-[7px] bg-gain">{g.range}</Pill>
            </button>
          </li>
        ))}
        {!results.length && <li className="col-span-3 py-8 text-center text-[13px] text-muted">No brands found</li>}
      </ul>
    </Screen>
  );
}
