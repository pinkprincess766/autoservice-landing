import type { SVGProps } from "react";
import type { ServiceIcon } from "../data/content.ts";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function OilIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3s5 6.2 5 10a5 5 0 0 1-10 0c0-3.8 5-10 5-10z" />
      <path d="M10 14.5c.6.8 1.3 1.2 2 1.2" />
    </svg>
  );
}

export function DiagIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16.5 20.5 21" />
      <path d="M11 8.2v5.3M8.4 11h5.2" />
    </svg>
  );
}

export function TireIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4.2v2.2M12 17.6v2.2M4.2 12h2.2M17.6 12h2.2" />
    </svg>
  );
}

export function SuspensionIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 3h8M9 3v3.2c0 1.2-.7 2.2-1.8 2.6L5 10.2M15 3v3.2c0 1.2.7 2.2 1.8 2.6L19 10.2" />
      <path d="M7 13.5c1.2-2 2.6-3 5-3s3.8 1 5 3c-1.2 2-2.6 3-5 3s-3.8-1-5-3z" />
      <path d="M12 16.5V21" />
    </svg>
  );
}

export function AlignIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5" />
    </svg>
  );
}

export function AcIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v18M5.2 7.2l13.6 9.6M18.8 7.2 5.2 16.8" />
      <path d="M12 7.2 9.8 5.4M12 7.2l2.2-1.8M6.6 10.2 4.4 9.4M6.6 10.2 5.6 12.6M17.4 10.2l2.2-.8M17.4 10.2l1 2.4" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 19 6.2v5.4c0 4-2.8 6.8-7 8.4-4.2-1.6-7-4.4-7-8.4V6.2L12 3.5z" />
      <path d="M9 12.1 11 14.2 15.2 9.8" />
    </svg>
  );
}

export function BoxIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.8 8 12 4.2 20.2 8 12 11.8 3.8 8z" />
      <path d="M3.8 8v8L12 19.8 20.2 16V8" />
      <path d="M12 11.8V19.8" />
    </svg>
  );
}

export function SofaIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12V9.5A2.5 2.5 0 0 1 7.5 7h9A2.5 2.5 0 0 1 19 9.5V12" />
      <path d="M4 12h16v4.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V12z" />
      <path d="M7 18.5V21M17 18.5V21M8.5 12v3.2M15.5 12v3.2" />
    </svg>
  );
}

export function ListIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 7h11M8 12h11M8 17h11" />
      <path d="M4.5 7h.5M4.5 12h.5M4.5 17h.5" />
    </svg>
  );
}

const serviceIcons = {
  oil: OilIcon,
  diag: DiagIcon,
  tire: TireIcon,
  suspension: SuspensionIcon,
  align: AlignIcon,
  ac: AcIcon,
} as const;

export function ServiceGlyph({ name, className }: { name: ServiceIcon; className?: string }) {
  const Glyph = serviceIcons[name];
  return <Glyph className={className} />;
}
