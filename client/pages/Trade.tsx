import { useState } from "react";
import { Screen } from "@/components/layout";
import { AssetCard, Chip, Pill, SectionTitle } from "@/components/ui";
import { cryptoAssets, totalBalance } from "@/data/mock";
import { money } from "@/lib/format";

// Demo series as SVG y-values; 1D is the designed curve. Replace with market data.
const series = {
  "1D": [77, 85, 65, 73, 53, 61, 43, 31, 39, 19, 15, 2],
  "1W": [88, 70, 76, 58, 66, 48, 54, 36, 44, 28, 18, 6],
  "1M": [60, 74, 68, 82, 56, 64, 40, 48, 26, 34, 16, 8],
  "1Y": [96, 90, 80, 86, 68, 58, 62, 42, 46, 30, 20, 4],
};
type Range = keyof typeof series;

export default function Trade() {
  const [range, setRange] = useState<Range>("1D");
  const line = series[range].map((y, i) => `${((i * 295) / 11).toFixed(1)},${y}`).join(" L");

  return (
    <Screen nav>
      <h1 className="mt-1 shrink-0 font-serif text-[24px] leading-8">Trade</h1>
      <section className="mt-7 shrink-0 rounded-card border border-border bg-card-strong px-[19px] pb-[17px] pt-[18px]">
        <h2 className="eyebrow text-[10.5px]">Portfolio value</h2>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-[34px] font-bold leading-[44px]">{money(totalBalance)}</p>
          <Pill className="bg-gain">+4.8%</Pill>
        </div>
        <p className="text-[12px] leading-[18px] text-muted">+$571.20 in the last 24 hours</p>
        <svg viewBox="0 0 295 105" className="mt-[14px] w-full text-gold" role="img" aria-label={`Portfolio trend, ${range}`}>
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity=".3" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M${line} L295,105 L0,105 Z`} fill="url(#area)" />
          <path d={`M${line}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <div className="mt-[11px] grid grid-cols-4 gap-1.5">
          {(Object.keys(series) as Range[]).map((r) => (
            <Chip key={r} active={r === range} onClick={() => setRange(r)} className={r === range ? undefined : "!border-transparent !bg-control dark:!border-border"}>
              {r}
            </Chip>
          ))}
        </div>
      </section>

      <div className="mt-[14px] shrink-0">
        <SectionTitle to="/wallet">Holdings</SectionTitle>
      </div>
      <div className="mt-[13px] shrink-0 space-y-4 pb-4">
        {cryptoAssets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} sub={asset.price} className="!h-[61px]" />
        ))}
      </div>
    </Screen>
  );
}
