import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function SparkleIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3z" />
      <path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5" strokeWidth={1.4} />
    </svg>
  );
}

export function BotIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 4V2m-3 2h6" />
      <rect x="4" y="7" width="16" height="12" rx="4" />
      <circle cx="9.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <path d="M2 12h2m16 0h2" />
    </svg>
  );
}

export function GlobeIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3.5 9h17M3.5 15h17" />
    </svg>
  );
}

export function QuillIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M20 4c-5.5 0-11 4.2-13.2 10.2L5 19l4.8-1.8C15.8 15 20 9.5 20 4z" />
      <path d="M5 19l7-7M9.5 14.5h5" />
    </svg>
  );
}

export function StoreIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 9l1.4-4.5A1.5 1.5 0 0 1 6.8 3.5h10.4a1.5 1.5 0 0 1 1.4 1L20 9" />
      <path d="M4 9a2.5 2.5 0 0 0 4 2 2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 0 4 0 2.5 2.5 0 0 0 4-2" />
      <path d="M5.5 11.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7.5" />
      <path d="M10 20.5V15h4v5.5" />
    </svg>
  );
}

export function ShieldIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6l7-3z" />
      <path d="M9.5 12.2l1.7 1.8 3.5-3.8" />
    </svg>
  );
}

export function CompassIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" />
    </svg>
  );
}

export function TicketIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" />
      <path d="M10 6v12" strokeDasharray="2 2.5" />
    </svg>
  );
}

export function IdCardIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6.5 15.5a3 3 0 0 1 5 0M14 10h4M14 13.5h3" />
    </svg>
  );
}

export function GamepadIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M6.5 8h11a4 4 0 0 1 3.8 5.2l-.9 3a2.5 2.5 0 0 1-4.2 1L14.5 15h-5l-1.7 2.2a2.5 2.5 0 0 1-4.2-1l-.9-3A4 4 0 0 1 6.5 8z" />
      <path d="M8 10.5v3M6.5 12h3" />
      <circle cx="15.5" cy="11" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="12.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MegaphoneIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M18 5v14l-7-3.5H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h5L18 5z" />
      <path d="M8 15.5l1.2 4" />
    </svg>
  );
}

export function BookIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v16H6.5A2.5 2.5 0 0 0 4 21V5.5z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v16h5.5A2.5 2.5 0 0 1 20 21V5.5z" />
    </svg>
  );
}

export function WrenchIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3-3a5.5 5.5 0 0 1-7.4 7.4l-6.6 6.6a2.1 2.1 0 1 1-3-3l6.6-6.6a5.5 5.5 0 0 1 7.4-7.4l-3 3z" />
    </svg>
  );
}

export function PaletteIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3H18a3 3 0 0 0 3-3A8.7 8.7 0 0 0 12 3z" />
      <circle cx="8.5" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ServerIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="4" width="18" height="6" rx="2" />
      <rect x="3" y="14" width="18" height="6" rx="2" />
      <circle cx="7" cy="7" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="7" cy="17" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DatabaseIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

export function HeartIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M12 20s-7.5-4.7-9-9.2C1.9 7.3 4.4 4.5 7.5 4.5c1.9 0 3.5 1 4.5 2.5 1-1.5 2.6-2.5 4.5-2.5 3.1 0 5.6 2.8 4.5 6.3-1.5 4.5-9 9.2-9 9.2z" />
    </svg>
  );
}

export function GiftIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7M12 8v12.5" />
      <path d="M12 8H8.5a2 2 0 1 1 0-4C11 4 12 8 12 8zm0 0h3.5a2 2 0 1 0 0-4C13 4 12 8 12 8z" />
    </svg>
  );
}

export function ChartIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M4 20h16M7 16v-5M12 16V7M17 16v-8" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
      <path d="M3 12.5h18" />
    </svg>
  );
}

export function CartIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M3 4h2.5l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6.2" />
      <circle cx="9.5" cy="19.5" r="1.2" />
      <circle cx="17.5" cy="19.5" r="1.2" />
    </svg>
  );
}

export function LayersIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <polygon points="12,3 3,8 12,13 21,8" />
      <polyline points="3,12.5 12,17.5 21,12.5" />
      <polyline points="3,17 12,22 21,17" />
    </svg>
  );
}

export function ZoomIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4M11 8v6M8 11h6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

export function UsersIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg {...base(size)} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.2" />
      <path d="M16.5 14.5a4 4 0 0 1 4 4.5" />
    </svg>
  );
}

export type FeatureIconKey =
  | "bot"
  | "globe"
  | "quill"
  | "store"
  | "shield"
  | "compass"
  | "ticket"
  | "id"
  | "gamepad"
  | "megaphone"
  | "book"
  | "wrench"
  | "palette"
  | "server"
  | "database"
  | "heart"
  | "gift"
  | "chart"
  | "briefcase"
  | "cart"
  | "layers"
  | "users"
  | "sparkle";

export function CustomIcon({
  name,
  size = 18,
  className = "",
}: {
  name: FeatureIconKey;
  size?: number;
  className?: string;
}) {
  const map: Record<FeatureIconKey, React.ReactNode> = {
    bot: <BotIcon size={size} className={className} />,
    globe: <GlobeIcon size={size} className={className} />,
    quill: <QuillIcon size={size} className={className} />,
    store: <StoreIcon size={size} className={className} />,
    shield: <ShieldIcon size={size} className={className} />,
    compass: <CompassIcon size={size} className={className} />,
    ticket: <TicketIcon size={size} className={className} />,
    id: <IdCardIcon size={size} className={className} />,
    gamepad: <GamepadIcon size={size} className={className} />,
    megaphone: <MegaphoneIcon size={size} className={className} />,
    book: <BookIcon size={size} className={className} />,
    wrench: <WrenchIcon size={size} className={className} />,
    palette: <PaletteIcon size={size} className={className} />,
    server: <ServerIcon size={size} className={className} />,
    database: <DatabaseIcon size={size} className={className} />,
    heart: <HeartIcon size={size} className={className} />,
    gift: <GiftIcon size={size} className={className} />,
    chart: <ChartIcon size={size} className={className} />,
    briefcase: <BriefcaseIcon size={size} className={className} />,
    cart: <CartIcon size={size} className={className} />,
    layers: <LayersIcon size={size} className={className} />,
    users: <UsersIcon size={size} className={className} />,
    sparkle: <SparkleIcon size={size} className={className} />,
  };
  return <>{map[name] ?? <SparkleIcon size={size} className={className} />}</>;
}
