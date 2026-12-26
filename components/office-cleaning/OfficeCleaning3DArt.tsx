'use client';

import { useId } from 'react';
import type {
  ProgrammeIconKey,
  WhyPillarIconKey,
} from '@/types/office-cleaning';

function useSvgPrefix(tag: string) {
  const raw = useId();
  return `${tag}-${raw.replace(/:/g, '')}`;
}

export function ComplianceShield3DArt() {
  const id = useSvgPrefix('shield3d');

  return (
    <div className="oc-open-stage oc-gov-sculpture">
      <svg
        className="oc-art-svg"
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Open-air 3D sculpted security and compliance shield with verified checkmark orb and lock badge"
      >
        <defs>
          <radialGradient id={`${id}-glow`} cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#ee2679" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#1c0a26" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-shield-outer`} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#f9c6dc" />
            <stop offset="45%" stopColor="#ee2679" />
            <stop offset="100%" stopColor="#561447" />
          </linearGradient>
          <linearGradient id={`${id}-shield-inner`} x1="20%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#4c1b66" />
            <stop offset="100%" stopColor="#1c0a26" />
          </linearGradient>
          <radialGradient id={`${id}-orb`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#f7a1c4" />
            <stop offset="100%" stopColor="#ee2679" />
          </radialGradient>
          <filter id={`${id}-drop`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#09020f" floodOpacity="0.52" />
          </filter>
        </defs>

        <circle cx="210" cy="170" r="148" fill={`url(#${id}-glow)`} />

        <ellipse
          cx="210"
          cy="180"
          rx="154"
          ry="60"
          transform="rotate(-14 210 180)"
          stroke="#f7a1c4"
          strokeOpacity="0.34"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        <g className="oc-float-slow" filter={`url(#${id}-drop)`}>
          <path
            d="M210 34 L316 76 C320 78 322 82 322 87 V170 C322 238 274 290 210 314 C146 290 98 238 98 170 V87 C98 82 100 78 104 76 L210 34 Z"
            fill={`url(#${id}-shield-outer)`}
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="2.5"
          />
          <path
            d="M210 58 L296 92 V168 C296 222 258 265 210 286 C162 265 124 222 124 168 V92 L210 58 Z"
            fill={`url(#${id}-shield-inner)`}
            stroke="#f7a1c4"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle cx="210" cy="164" r="46" fill={`url(#${id}-orb)`} stroke="#ffffff" strokeWidth="2.5" />
          <path
            d="M190 165 L204 179 L232 149"
            stroke="#1c0a26"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        <g className="oc-float-alt" filter={`url(#${id}-drop)`}>
          <rect x="292" y="106" width="66" height="58" rx="18" fill="#ffffff" />
          <path
            d="M315 130 V124 C315 118.5 319.5 114 325 114 C330.5 114 335 118.5 335 124 V130"
            stroke="#b8105c"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="310" y="130" width="30" height="22" rx="7" fill="#ee2679" />
          <circle cx="325" cy="141" r="3" fill="#ffffff" />
        </g>

        <g className="oc-pulse-glow">
          <rect
            x="58"
            y="206"
            width="78"
            height="36"
            rx="18"
            fill="#ffffff"
            fillOpacity="0.16"
            stroke="#f9c6dc"
            strokeOpacity="0.52"
          />
          <text
            x="97"
            y="229"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            £10M
          </text>
        </g>
      </svg>
    </div>
  );
}

export function SustainabilityEco3DArt() {
  const id = useSvgPrefix('eco3d');

  return (
    <div className="oc-open-stage oc-gov-sculpture">
      <svg
        className="oc-art-svg"
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Open-air 3D translucent eco droplet cradling a rose-blush botanical leaf and zero-emission EV sparks"
      >
        <defs>
          <radialGradient id={`${id}-aura`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0478f" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#1c0a26" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-droplet`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="40%" stopColor="#f9c6dc" stopOpacity="0.45" />
            <stop offset="82%" stopColor="#ee2679" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#8e1f5e" stopOpacity="0.72" />
          </radialGradient>
          <linearGradient id={`${id}-leaf`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#f7a1c4" />
            <stop offset="100%" stopColor="#ee2679" />
          </linearGradient>
          <filter id={`${id}-drop`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#09020f" floodOpacity="0.5" />
          </filter>
        </defs>

        <circle cx="210" cy="170" r="148" fill={`url(#${id}-aura)`} />

        <ellipse
          cx="210"
          cy="190"
          rx="154"
          ry="58"
          transform="rotate(14 210 190)"
          stroke="#f9c6dc"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="6 8"
        />

        <g className="oc-float-slow" filter={`url(#${id}-drop)`}>
          <path
            d="M210 34 C210 34 308 142 308 206 C308 260 264 304 210 304 C156 304 112 260 112 206 C112 142 210 34 210 34 Z"
            fill={`url(#${id}-droplet)`}
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="2.5"
          />
          <ellipse
            cx="166"
            cy="160"
            rx="14"
            ry="32"
            transform="rotate(24 166 160)"
            fill="#ffffff"
            fillOpacity="0.5"
          />
          <path
            d="M254 146 C202 146 166 182 166 234 C218 234 254 198 254 146 Z"
            fill={`url(#${id}-leaf)`}
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path
            d="M168 232 C192 210 216 186 242 160"
            stroke="#8e1f5e"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        <g className="oc-float-alt" filter={`url(#${id}-drop)`}>
          <rect x="286" y="100" width="80" height="44" rx="16" fill="#ffffff" />
          <text
            x="326"
            y="127"
            textAnchor="middle"
            fill="#b8105c"
            fontSize="14"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            100% EV
          </text>
        </g>

        <g className="oc-sparkle-twinkle">
          <circle cx="92" cy="138" r="14" fill={`url(#${id}-droplet)`} stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="332" cy="248" r="11" fill={`url(#${id}-droplet)`} stroke="#ffffff" strokeWidth="1.5" />
          <path
            d="M116 256 C117.5 265 122 269.5 131 271 C122 272.5 117.5 277 116 286 C114.5 277 110 272.5 101 271 C110 269.5 114.5 265 116 256 Z"
            fill="#f9c6dc"
          />
        </g>
      </svg>
    </div>
  );
}

export function WhyPillar3DIcon({ iconKey }: { iconKey: WhyPillarIconKey }) {
  switch (iconKey) {
    case 'manager':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle cx="13" cy="8.5" r="4.2" fill="currentColor" fillOpacity="0.95" />
          <path
            d="M5.5 21.5C5.5 17.6 8.8 15 13 15C17.2 15 20.5 17.6 20.5 21.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="7.5" r="2.2" fill="currentColor" fillOpacity="0.55" />
        </svg>
      );
    case 'team':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="3.4" fill="currentColor" />
          <circle cx="17" cy="10.5" r="2.8" fill="currentColor" fillOpacity="0.6" />
          <path
            d="M4 21C4 17.8 6.4 15.6 9.5 15.6C12.6 15.6 15 17.8 15 21"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15.5 16.5C18.5 16.5 21.5 18.2 21.5 21"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'audit':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <rect
            x="4.5"
            y="4"
            width="17"
            height="18"
            rx="4.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9 12.5L11.8 15.2L17 9.8"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'schedule':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle
            cx="13"
            cy="13"
            r="8.5"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M13 8.5V13.2L16.2 15.2"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rapid':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M14.5 3.5L6.5 14H12.5L11.5 22.5L19.5 12H13.5L14.5 3.5Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'compliance':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M13 3.5L20.5 6.8V12.5C20.5 17.2 17.3 21 13 22.5C8.7 21 5.5 17.2 5.5 12.5V6.8L13 3.5Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9.8 12.8L12 15L16.4 10.6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Programme3DIcon({
  iconKey,
  size = 'sm',
}: {
  iconKey: ProgrammeIconKey;
  size?: 'sm' | 'lg';
}) {
  const id = useSvgPrefix(`prog-${iconKey}-${size}`);
  const px = size === 'lg' ? 48 : 24;

  switch (iconKey) {
    case 'daily':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <path
            d="M14 4C14.8 10.5 17.5 13.2 24 14C17.5 14.8 14.8 17.5 14 24C13.2 17.5 10.5 14.8 4 14C10.5 13.2 13.2 10.5 14 4Z"
            fill={`url(#${id}-g)`}
          />
          <circle cx="21" cy="7" r="2" fill="#ffffff" />
        </svg>
      );
    case 'desk':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <rect x="4.5" y="5.5" width="19" height="12.5" rx="3.5" fill={`url(#${id}-g)`} />
          <rect x="7" y="8" width="14" height="7.5" rx="2" fill="#8e1f5e" fillOpacity="0.45" />
          <path d="M11 18V21.5M17 18V21.5M8.5 22H19.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <rect x="6" y="11" width="12.5" height="11" rx="4" fill={`url(#${id}-g)`} />
          <path d="M18.5 13H20.5C22 13 23 14 23 15.5C23 17 22 18 20.5 18H18.5" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M9.5 7.5C9.5 6 10.5 5.5 10.5 4M14 7.5C14 6 15 5.5 15 4" stroke="#f9c6dc" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'washroom':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <path
            d="M14 4.5C14 4.5 21 12 21 16.8C21 20.7 17.9 23.5 14 23.5C10.1 23.5 7 20.7 7 16.8C7 12 14 4.5 14 4.5Z"
            fill={`url(#${id}-g)`}
          />
          <circle cx="11.5" cy="15.5" r="2" fill="#8e1f5e" fillOpacity="0.35" />
        </svg>
      );
    case 'carpet':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <rect x="4.5" y="7" width="19" height="14" rx="4" fill={`url(#${id}-g)`} />
          <path d="M8 12.5Q11 10 14 12.5T20 12.5M8 16.5Q11 14 14 16.5T20 16.5" stroke="#8e1f5e" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'floor':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <path d="M14 5L24 10.5L14 16L4 10.5L14 5Z" fill={`url(#${id}-g)`} />
          <path d="M4 15.5L14 21L24 15.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'window':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <rect x="5" y="5" width="18" height="18" rx="4" fill={`url(#${id}-g)`} fillOpacity="0.28" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M14 5V23M5 14H23" stroke="#ffffff" strokeWidth="2" />
          <path d="M8.5 11L11.5 8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'waste':
      return (
        <svg width={px} height={px} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="28" y2="28">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f9c6dc" />
            </linearGradient>
          </defs>
          <path
            d="M20.5 11.5C19 8 15.5 6 11.8 6.8C8.6 7.5 6.3 10.3 6 13.5M7.5 16.5C9 20 12.5 22 16.2 21.2C19.4 20.5 21.7 17.7 22 14.5"
            stroke={`url(#${id}-g)`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M18 11.5H21V8.5M10 16.5H7V19.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
