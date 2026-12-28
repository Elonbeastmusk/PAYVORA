import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const Svg = ({ size = 24, children, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 10.2a2 2 0 0 1 .8-1.6l6.5-4.9a2 2 0 0 1 2.4 0l6.5 4.9a2 2 0 0 1 .8 1.6V18a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z" />
    <path d="M16.5 13.5V17" />
  </Svg>
);

export const WalletIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 11V7a3 3 0 0 1 3-3H13a3 3 0 0 1 3 3" />
    <path d="M9 7h9a3.5 3.5 0 0 1 3.5 3.5v6A3.5 3.5 0 0 1 18 20H9.5" />
    <circle cx="16.5" cy="13.5" r="1.3" />
  </Svg>
);

export const TradeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7.5h15.5M15.5 3.5l4.5 4-4.500 4" />
    <path d="M20 16.5H4.5M8.5 12.5l-4.5 4 4.500 4" />
  </Svg>
);

export const CardsIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="4.5" />
    <path d="M2.5 9.5h19M10.5 15.5h1M14.5 15.5h3" />
  </Svg>
);

export const ProfileIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="6.5" r="4" />
    <path d="M4.5 21.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" />
  </Svg>
);

export const FaceIdIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 7V5.5A2.5 2.5 0 0 1 5.5 3H7M17 3h1.5A2.5 2.5 0 0 1 21 5.5V7M21 17v1.5a2.5 2.5 0 0 1-2.5 2.5H17M7 21H5.5A2.5 2.5 0 0 1 3 18.5V17" />
    <path d="M8 8.5V10M16 8.5V10M12 8.5v4h-1M8.5 15.5c2 1.6 5 1.6 7 0" />
  </Svg>
);

/** The line wallet used in onboarding. */
export const BillfoldIcon = (p: IconProps) => (
  <Svg strokeWidth={1.2} {...p}>
    <path d="M18.5 7V3.5a1 1 0 0 0-1-1H4.8a2.3 2.3 0 0 0 0 4.6H19a1.5 1.5 0 0 1 1.5 1.5V11" />
    <path d="M2.5 4.8V19A2.5 2.5 0 0 0 5 21.5h14a1.5 1.5 0 0 0 1.5-1.5v-3.5" />
    <path d="M22 11h-4.5a2.75 2.75 0 0 0 0 5.5H22z" />
  </Svg>
);

export const GiftIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  </Svg>
);
