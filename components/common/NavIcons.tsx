import type React from 'react';
import type { NavIconKey } from '@/types/dazzle';

export interface IconProps {
  size?: number;
  className?: string;
}

export interface NavIconProps extends IconProps {
  iconKey?: NavIconKey;
}

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const NAV_ICON_PATHS: Record<NavIconKey, React.ReactNode> = {
  office: (
    <>
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
      <path d="M16 9h2a2 2 0 0 1 2 2v10" />
      <path d="M2 21h20" />
      <path d="M8 7h4M8 11h4M8 15h4" />
    </>
  ),
  daily: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 9h18" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  commercial: (
    <>
      <path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Z" />
      <path d="M3 9 5 4h14l2 5" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  daytime: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  communal: (
    <>
      <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
      <path d="M3 21h18" />
      <path d="M10 7h4M10 11h4M10 21v-5a2 2 0 0 1 4 0v5" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M12 3v18M3 12h18" />
      <path d="m6.5 8.5 2-2M15.5 17.5l2-2" />
    </>
  ),
  carpet: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  handyperson: (
    <>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.2-2.2 1.4-3Z" />
    </>
  ),
  washroom: (
    <>
      <path d="M12 3s6 6.2 6 10.5a6 6 0 1 1-12 0C6 9.2 12 3 12 3Z" />
      <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  reception: (
    <>
      <path d="M4 18h16" />
      <path d="M6 18a6 6 0 0 1 12 0" />
      <path d="M12 9v3M10 9h4" />
      <path d="M2 21h20" />
    </>
  ),
  wellbeing: (
    <>
      <path d="M12 20.5s-7-4.4-8.5-9.2A5 5 0 0 1 12 6.8a5 5 0 0 1 8.5 4.5C19 16.1 12 20.5 12 20.5Z" />
    </>
  ),
  waste: (
    <>
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-2.7L16.9 9.5" />
      <path d="M14.5 5.3 12.7 2.4a1.8 1.8 0 0 0-3.1 0L6.8 7" />
      <path d="m14 16-3 3 3 3" />
    </>
  ),
  corporate: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </>
  ),
  finance: (
    <>
      <path d="M3 10h18L12 3 3 10Z" />
      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
      <path d="M3 21h18" />
    </>
  ),
  legal: (
    <>
      <path d="M12 3v18M6 21h12" />
      <path d="M5 7h14" />
      <path d="m5 7-2.5 5.5a3 3 0 0 0 5 0L5 7Z" />
      <path d="m19 7-2.5 5.5a3 3 0 0 0 5 0L19 7Z" />
    </>
  ),
  tech: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" />
    </>
  ),
  retail: (
    <>
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  hospitality: (
    <>
      <path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
      <path d="M18.5 15.5 19.3 17.7l2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  gym: (
    <>
      <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
    </>
  ),
  coworking: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9.5" r="2.2" />
      <path d="M16.5 19h4a4 4 0 0 0-3.2-3.9" />
    </>
  ),
  property: (
    <>
      <circle cx="7.5" cy="14.5" r="3.5" />
      <path d="M10.5 12 19 3.5" />
      <path d="m16 6.5 2.5 2.5M18.5 4l2 2" />
    </>
  ),
  education: (
    <>
      <path d="m2 9 10-5 10 5-10 5-10-5Z" />
      <path d="M6 11.5v4.8c0 1.4 2.7 2.7 6 2.7s6-1.3 6-2.7v-4.8" />
      <path d="M22 9v6" />
    </>
  ),
  medical: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  industrial: (
    <>
      <path d="M3 21V9l6 4V9l6 4V5h6v16H3Z" />
      <path d="M17 16h1" />
    </>
  ),
  district: (
    <>
      <path d="M12 21s-6-5.2-6-10.5a6 6 0 1 1 12 0C18 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </>
  ),
  hub: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
    </>
  ),
  hq: (
    <>
      <path d="m12 3 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16l-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3Z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="7.5" r="3.2" />
      <path d="M3 19.5a6 6 0 0 1 12 0" />
      <path d="M16 11a3 3 0 0 1 0-6M21 19.5a5 5 0 0 0-4-4.9" />
    </>
  ),
  techPortal: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
      <path d="m7.5 11.5 3-3 2.5 2.5 3.5-3.5" />
    </>
  ),
  insights: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  faq: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.3a2.6 2.6 0 0 1 4.9.9c0 1.8-2.4 2.3-2.4 3.8" />
      <path d="M12 17h.01" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.8 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.7 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  ev: (
    <>
      <path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9 14v7l3-2 3 2v-7" />
    </>
  ),
  survey: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V2.5h6V4" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

export function NavIcon({ iconKey = 'office', size = 18, className }: NavIconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      {...ICON_PROPS}
    >
      {NAV_ICON_PATHS[iconKey]}
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 11, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}

export function PhoneIcon({ size = 15, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      {...ICON_PROPS}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
