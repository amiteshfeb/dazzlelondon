'use client';

import { useId } from 'react';
import type {
  OfficeHeroCallout,
  ProgrammeIconKey,
  WhyPillarIconKey,
} from '@/types/office-cleaning';

function useSvgPrefix(tag: string) {
  const raw = useId();
  return `${tag}-${raw.replace(/:/g, '')}`;
}

export function CleaningHero3DArt({
  callouts,
}: {
  callouts: OfficeHeroCallout[];
}) {
  const id = useSvgPrefix('hero3d');

  return (
    <div className="oc-hero-art-wrap">
      <div className="oc-art-stage oc-hero-art-stage">
        <svg
          className="oc-art-svg"
          viewBox="0 0 520 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="3D abstract office cleaning illustration with frosted workspace prism, eco spray bottle, floating soap bubbles, and sparkle crystal"
        >
          <defs>
            <radialGradient id={`${id}-aura`} cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#ee2679" stopOpacity="0.44" />
              <stop offset="55%" stopColor="#8e1f5e" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1c0a26" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={`${id}-prism-top`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f9c6dc" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#f0478f" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#561447" stopOpacity="0.82" />
            </linearGradient>

            <linearGradient id={`${id}-prism-left`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4c1b66" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#230b30" stopOpacity="0.96" />
            </linearGradient>

            <linearGradient id={`${id}-prism-right`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8e1f5e" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#2a0f39" stopOpacity="0.98" />
            </linearGradient>

            <linearGradient id={`${id}-bottle-body`} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="52%" stopColor="#fde6f0" />
              <stop offset="100%" stopColor="#f3b2ce" />
            </linearGradient>

            <linearGradient id={`${id}-bottle-liquid`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7a1c4" />
              <stop offset="55%" stopColor="#ee2679" />
              <stop offset="100%" stopColor="#8e1f5e" />
            </linearGradient>

            <linearGradient id={`${id}-nozzle`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7a1c4" />
              <stop offset="48%" stopColor="#ee2679" />
              <stop offset="100%" stopColor="#b8105c" />
            </linearGradient>

            <radialGradient id={`${id}-sparkle`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#f9c6dc" />
              <stop offset="78%" stopColor="#ee2679" />
              <stop offset="100%" stopColor="#b8105c" />
            </radialGradient>

            <radialGradient id={`${id}-bubble`} cx="32%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="38%" stopColor="#f9c6dc" stopOpacity="0.45" />
              <stop offset="78%" stopColor="#ee2679" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f7a1c4" stopOpacity="0.65" />
            </radialGradient>

            <linearGradient id={`${id}-desk-glass`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#f7a1c4" stopOpacity="0.1" />
            </linearGradient>

            <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#0b0211" floodOpacity="0.52" />
            </filter>

            <filter id={`${id}-pink-glow`} x="-35%" y="-35%" width="170%" height="170%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#ee2679" floodOpacity="0.42" />
            </filter>
          </defs>

          {/* Soft ambient backdrop glow */}
          <ellipse cx="265" cy="215" rx="220" ry="165" fill={`url(#${id}-aura)`} />

          {/* Subtle orbital sparkle track */}
          <ellipse
            cx="260"
            cy="228"
            rx="192"
            ry="76"
            transform="rotate(-11 260 228)"
            stroke="#f7a1c4"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Isometric 3D Workspace Glass Prism Platform */}
          <g filter={`url(#${id}-shadow)`}>
            {/* Left face */}
            <path
              d="M90 250 L260 338 L260 374 L90 286 C82 282 78 274 78 265 L78 258 C78 252 84 247 90 250 Z"
              fill={`url(#${id}-prism-left)`}
              stroke="#f9c6dc"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            {/* Right face */}
            <path
              d="M260 338 L430 250 C436 247 442 252 442 258 L442 265 C442 274 438 282 430 286 L260 374 Z"
              fill={`url(#${id}-prism-right)`}
              stroke="#f9c6dc"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            {/* Top rounded diamond slab */}
            <path
              d="M250 165 C256 162 264 162 270 165 L432 246 C440 250 440 260 432 264 L270 345 C264 348 256 348 250 345 L88 264 C80 260 80 250 88 246 Z"
              fill={`url(#${id}-prism-top)`}
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            {/* Glossy inner desk tile */}
            <path
              d="M254 184 C258 182 262 182 266 184 L398 250 C403 252.5 403 258.5 398 261 L266 327 C262 329 258 329 254 327 L122 261 C117 258.5 117 252.5 122 250 Z"
              fill={`url(#${id}-desk-glass)`}
              stroke="#ffffff"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </g>

          {/* Cute 3D Rounded Monitor / Workspace Desk Plaque on Platform */}
          <g className="oc-float-slow" filter={`url(#${id}-shadow)`}>
            {/* Desk shadow */}
            <ellipse cx="212" cy="256" rx="48" ry="18" fill="#1c0a26" fillOpacity="0.34" />
            {/* Monitor stand */}
            <rect x="200" y="226" width="24" height="24" rx="8" fill="#f7a1c4" />
            <ellipse cx="212" cy="251" rx="28" ry="10" fill="#fce4ef" stroke="#ffffff" strokeWidth="1.5" />
            {/* Cute rounded monitor frame */}
            <rect
              x="148"
              y="142"
              width="128"
              height="90"
              rx="22"
              fill={`url(#${id}-bottle-body)`}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            {/* Screen inner glass */}
            <rect x="160" y="154" width="104" height="66" rx="14" fill="#2a0f39" />
            {/* Cleanliness audit bar inside screen */}
            <rect x="172" y="170" width="52" height="10" rx="5" fill="#f7a1c4" fillOpacity="0.4" />
            <rect x="172" y="170" width="44" height="10" rx="5" fill="#ee2679" />
            <rect x="172" y="188" width="76" height="8" rx="4" fill="#ffffff" fillOpacity="0.18" />
            <rect x="172" y="202" width="60" height="8" rx="4" fill="#ffffff" fillOpacity="0.14" />
            {/* Cute green/pink verified check orb on screen */}
            <circle cx="244" cy="178" r="11" fill="#ee2679" />
            <path
              d="M239.5 178L242.5 181L248.5 175"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Cute Rounded 3D Eco-Spray Bottle */}
          <g className="oc-float-alt" filter={`url(#${id}-shadow)`}>
            {/* Shadow on platform */}
            <ellipse cx="342" cy="264" rx="42" ry="15" fill="#1c0a26" fillOpacity="0.34" />
            {/* Plump bottle lower shell */}
            <rect
              x="298"
              y="148"
              width="88"
              height="112"
              rx="36"
              fill={`url(#${id}-bottle-body)`}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            {/* Rose eco-liquid inside bottle */}
            <path
              d="M306 196 C324 188 358 204 378 194 L378 228 C378 242 367 252 352 252 L332 252 C317 252 306 242 306 228 Z"
              fill={`url(#${id}-bottle-liquid)`}
            />
            {/* Glossy vertical specular highlight */}
            <rect x="313" y="164" width="12" height="72" rx="6" fill="#ffffff" fillOpacity="0.68" />
            {/* Cute heart-sparkle emblem on bottle */}
            <path
              d="M342 206 C343 216 348 221 358 222 C348 223 343 228 342 238 C341 228 336 223 326 222 C336 221 341 216 342 206 Z"
              fill="#ffffff"
              fillOpacity="0.92"
            />
            {/* Bottle neck collar */}
            <rect x="325" y="130" width="34" height="24" rx="10" fill="#f7a1c4" stroke="#ffffff" strokeWidth="2" />
            {/* Cute pink spray nozzle head & trigger */}
            <path
              d="M320 112 C320 102 328 96 340 96 L372 96 C380 96 386 102 386 110 C386 118 380 124 372 124 L354 124 L354 134 L330 134 L330 124 C324 124 320 118 320 112 Z"
              fill={`url(#${id}-nozzle)`}
              stroke="#ffffff"
              strokeWidth="2"
            />
            {/* Rounded spray trigger */}
            <path
              d="M358 124 L374 146 C377 150 371 155 366 151 L348 128 Z"
              fill="#f0478f"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            {/* Cute mist pearls coming out of nozzle */}
            <circle cx="404" cy="102" r="5" fill="#ffffff" fillOpacity="0.9" />
            <circle cx="420" cy="92" r="4" fill="#f9c6dc" fillOpacity="0.9" />
            <circle cx="424" cy="112" r="3.5" fill="#f7a1c4" fillOpacity="0.85" />
            <circle cx="436" cy="100" r="2.8" fill="#ffffff" fillOpacity="0.85" />
          </g>

          {/* Plump 3D Dazzle 4-Point Sparkle Crystal */}
          <g className="oc-sparkle-twinkle" filter={`url(#${id}-pink-glow)`}>
            <path
              d="M274 52 C278 88 296 106 332 110 C296 114 278 132 274 168 C270 132 252 114 216 110 C252 106 270 88 274 52 Z"
              fill={`url(#${id}-sparkle)`}
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Inner highlight facet */}
            <path
              d="M274 72 C276 94 286 104 308 106 C286 108 276 118 274 140 C272 118 262 108 240 106 C262 104 272 94 274 72 Z"
              fill="#ffffff"
              fillOpacity="0.48"
            />
          </g>

          {/* Iridescent Floating 3D Soap Bubbles */}
          <g className="oc-float-slow">
            <circle cx="116" cy="138" r="22" fill={`url(#${id}-bubble)`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
            <ellipse cx="109" cy="129" rx="6" ry="3.5" transform="rotate(-30 109 129)" fill="#ffffff" fillOpacity="0.85" />

            <circle cx="432" cy="168" r="18" fill={`url(#${id}-bubble)`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />
            <ellipse cx="426" cy="161" rx="5" ry="3" transform="rotate(-25 426 161)" fill="#ffffff" fillOpacity="0.85" />

            <circle cx="156" cy="328" r="14" fill={`url(#${id}-bubble)`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="152" cy="323" r="3" fill="#ffffff" fillOpacity="0.85" />

            <circle cx="404" cy="316" r="12" fill={`url(#${id}-bubble)`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="400" cy="312" r="2.5" fill="#ffffff" fillOpacity="0.85" />
          </g>

          {/* Secondary Mini Sparkles */}
          <g className="oc-pulse-glow">
            <path
              d="M150 86 C151.5 96 156 100.5 166 102 C156 103.5 151.5 108 150 118 C148.5 108 144 103.5 134 102 C144 100.5 148.5 96 150 86 Z"
              fill="#f9c6dc"
            />
            <path
              d="M446 218 C447 225 450 228 457 229 C450 230 447 233 446 240 C445 233 442 230 435 229 C442 228 445 225 446 218 Z"
              fill="#ffffff"
            />
          </g>
        </svg>

        <div className="oc-hero-callouts">
          {callouts.map((callout, index) => (
            <div
              key={callout.id}
              className={
                index === 0
                  ? 'oc-hero-callout oc-hero-callout--top'
                  : 'oc-hero-callout oc-hero-callout--bottom'
              }
            >
              <span className="oc-hero-callout-icon" aria-hidden="true">
                {index === 0 ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 1.5L9.7 5.3L13.8 5.9L10.8 8.8L11.5 13L8 11.1L4.5 13L5.2 8.8L2.2 5.9L6.3 5.3L8 1.5Z"
                      fill="currentColor"
                    />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.2 8.2L6.4 11.4L12.8 4.8"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <div>
                <span className="oc-hero-callout-value">{callout.value}</span>
                <span className="oc-hero-callout-label">{callout.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ComplianceShield3DArt() {
  const id = useSvgPrefix('shield3d');

  return (
    <div className="oc-art-stage">
      <svg
        className="oc-art-svg"
        viewBox="0 0 420 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="3D sculpted security and compliance shield with verified checkmark orb and lock badge"
      >
        <defs>
          <radialGradient id={`${id}-glow`} cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#ee2679" stopOpacity="0.42" />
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

        <circle cx="210" cy="180" r="150" fill={`url(#${id}-glow)`} />

        {/* Orbital governance ring */}
        <ellipse
          cx="210"
          cy="190"
          rx="156"
          ry="64"
          transform="rotate(-14 210 190)"
          stroke="#f7a1c4"
          strokeOpacity="0.34"
          strokeWidth="2"
          strokeDasharray="8 8"
        />

        {/* 3D Clay Shield */}
        <g className="oc-float-slow" filter={`url(#${id}-drop)`}>
          {/* Back bevel */}
          <path
            d="M210 42 L316 84 C320 86 322 90 322 95 V178 C322 246 274 298 210 322 C146 298 98 246 98 178 V95 C98 90 100 86 104 84 L210 42 Z"
            fill={`url(#${id}-shield-outer)`}
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="2.5"
          />
          {/* Recessed dark plum core */}
          <path
            d="M210 66 L296 100 V176 C296 230 258 273 210 294 C162 273 124 230 124 176 V100 L210 66 Z"
            fill={`url(#${id}-shield-inner)`}
            stroke="#f7a1c4"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Glossy checkmark pill */}
          <circle cx="210" cy="172" r="46" fill={`url(#${id}-orb)`} stroke="#ffffff" strokeWidth="2.5" />
          <path
            d="M190 173 L204 187 L232 157"
            stroke="#1c0a26"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating mini lock pill */}
        <g className="oc-float-alt" filter={`url(#${id}-drop)`}>
          <rect x="292" y="114" width="66" height="58" rx="18" fill="#ffffff" />
          <path
            d="M315 138 V132 C315 126.5 319.5 122 325 122 C330.5 122 335 126.5 335 132 V138"
            stroke="#b8105c"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="310" y="138" width="30" height="22" rx="7" fill="#ee2679" />
          <circle cx="325" cy="149" r="3" fill="#ffffff" />
        </g>

        {/* Floating accreditation sparkle pill */}
        <g className="oc-pulse-glow">
          <rect x="60" y="214" width="76" height="36" rx="18" fill="#ffffff" fillOpacity="0.16" stroke="#f9c6dc" strokeOpacity="0.5" />
          <text
            x="98"
            y="237"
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
    <div className="oc-art-stage">
      <svg
        className="oc-art-svg"
        viewBox="0 0 420 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="3D translucent eco droplet cradling a rose-blush botanical leaf and zero-emission sparkle nodes"
      >
        <defs>
          <radialGradient id={`${id}-aura`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0478f" stopOpacity="0.4" />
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

        <circle cx="210" cy="180" r="150" fill={`url(#${id}-aura)`} />

        {/* Orbital eco ring */}
        <ellipse
          cx="210"
          cy="200"
          rx="154"
          ry="58"
          transform="rotate(14 210 200)"
          stroke="#f9c6dc"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeDasharray="6 8"
        />

        {/* 3D Translucent Water Droplet Orb */}
        <g className="oc-float-slow" filter={`url(#${id}-drop)`}>
          <path
            d="M210 42 C210 42 308 150 308 214 C308 268 264 312 210 312 C156 312 112 268 112 214 C112 150 210 42 210 42 Z"
            fill={`url(#${id}-droplet)`}
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="2.5"
          />
          {/* Specular shine */}
          <ellipse
            cx="166"
            cy="168"
            rx="14"
            ry="32"
            transform="rotate(24 166 168)"
            fill="#ffffff"
            fillOpacity="0.5"
          />
          {/* Cute 3D Leaf inside droplet */}
          <path
            d="M254 154 C202 154 166 190 166 242 C218 242 254 206 254 154 Z"
            fill={`url(#${id}-leaf)`}
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path
            d="M168 240 C192 218 216 194 242 168"
            stroke="#8e1f5e"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Orbiting EV badge */}
        <g className="oc-float-alt" filter={`url(#${id}-drop)`}>
          <rect x="286" y="108" width="76" height="44" rx="16" fill="#ffffff" />
          <text
            x="324"
            y="135"
            textAnchor="middle"
            fill="#b8105c"
            fontSize="14"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            100% EV
          </text>
        </g>

        {/* Floating eco pearls */}
        <g className="oc-sparkle-twinkle">
          <circle cx="92" cy="146" r="14" fill={`url(#${id}-droplet)`} stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="332" cy="256" r="11" fill={`url(#${id}-droplet)`} stroke="#ffffff" strokeWidth="1.5" />
          <path
            d="M116 264 C117.5 273 122 277.5 131 279 C122 280.5 117.5 285 116 294 C114.5 285 110 280.5 101 279 C110 277.5 114.5 273 116 264 Z"
            fill="#f9c6dc"
          />
        </g>
      </svg>
    </div>
  );
}

export function MultiSiteConstellation3DArt() {
  const id = useSvgPrefix('multi3d');

  return (
    <div className="oc-art-stage oc-art-stage--light">
      <svg
        className="oc-art-svg"
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="3D multi-site London office constellation showing interconnected City, West End, and Canary Wharf office towers"
      >
        <defs>
          <radialGradient id={`${id}-aura`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f7a1c4" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-plate`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fdf2f7" />
            <stop offset="100%" stopColor="#f4dce8" />
          </linearGradient>
          <linearGradient id={`${id}-tower-plum`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#561447" />
            <stop offset="100%" stopColor="#1c0a26" />
          </linearGradient>
          <linearGradient id={`${id}-tower-pink`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f0478f" />
            <stop offset="100%" stopColor="#b8105c" />
          </linearGradient>
          <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#1c0a26" floodOpacity="0.18" />
          </filter>
        </defs>

        <circle cx="230" cy="180" r="165" fill={`url(#${id}-aura)`} />

        {/* Tilted isometric base plate */}
        <g filter={`url(#${id}-soft)`}>
          <path
            d="M222 142 C227 139 233 139 238 142 L398 222 C405 225.5 405 234.5 398 238 L238 318 C233 320.5 227 320.5 222 318 L62 238 C55 234.5 55 225.5 62 222 Z"
            fill={`url(#${id}-plate)`}
            stroke="#ffffff"
            strokeWidth="3"
          />
        </g>

        {/* Glowing pink constellation arcs linking towers */}
        <path
          d="M142 152 Q230 90 318 158"
          stroke="#ee2679"
          strokeWidth="3"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M142 198 Q230 250 318 202"
          stroke="#b8105c"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />

        {/* West End Tower (Left) */}
        <g className="oc-float-alt" filter={`url(#${id}-soft)`}>
          <rect x="96" y="128" width="76" height="106" rx="20" fill={`url(#${id}-tower-plum)`} stroke="#ffffff" strokeWidth="2.5" />
          <rect x="112" y="148" width="18" height="14" rx="4" fill="#f9c6dc" />
          <rect x="138" y="148" width="18" height="14" rx="4" fill="#f7a1c4" fillOpacity="0.55" />
          <rect x="112" y="170" width="18" height="14" rx="4" fill="#f7a1c4" fillOpacity="0.55" />
          <rect x="138" y="170" width="18" height="14" rx="4" fill="#f9c6dc" />
          <rect x="112" y="192" width="44" height="12" rx="4" fill="#ee2679" />
        </g>

        {/* City HQ Tower (Center Tallest) */}
        <g className="oc-float-slow" filter={`url(#${id}-soft)`}>
          <rect x="186" y="74" width="88" height="168" rx="24" fill={`url(#${id}-tower-pink)`} stroke="#ffffff" strokeWidth="3" />
          <rect x="204" y="96" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.92" />
          <rect x="234" y="96" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.65" />
          <rect x="204" y="122" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.65" />
          <rect x="234" y="122" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.92" />
          <rect x="204" y="148" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.92" />
          <rect x="234" y="148" width="22" height="16" rx="5" fill="#ffffff" fillOpacity="0.65" />
          <rect x="216" y="196" width="28" height="46" rx="10" fill="#1c0a26" fillOpacity="0.32" />
        </g>

        {/* Canary Wharf Tower (Right) */}
        <g className="oc-float-alt" filter={`url(#${id}-soft)`}>
          <rect x="290" y="114" width="76" height="120" rx="20" fill={`url(#${id}-tower-plum)`} stroke="#ffffff" strokeWidth="2.5" />
          <rect x="306" y="134" width="44" height="12" rx="4" fill="#f9c6dc" />
          <rect x="306" y="156" width="18" height="14" rx="4" fill="#ee2679" />
          <rect x="332" y="156" width="18" height="14" rx="4" fill="#f7a1c4" />
          <rect x="306" y="178" width="44" height="12" rx="4" fill="#ffffff" fillOpacity="0.35" />
        </g>

        {/* Floating Sparkle & Node Badges */}
        <g className="oc-pulse-glow">
          <circle cx="230" cy="54" r="14" fill="#ffffff" stroke="#ee2679" strokeWidth="2.5" />
          <path
            d="M230 46 C230.8 51 233 53.2 238 54 C233 54.8 230.8 57 230 62 C229.2 57 227 54.8 222 54 C227 53.2 229.2 51 230 46 Z"
            fill="#ee2679"
          />
          <circle cx="134" cy="112" r="7" fill="#ee2679" stroke="#ffffff" strokeWidth="2" />
          <circle cx="328" cy="98" r="7" fill="#ee2679" stroke="#ffffff" strokeWidth="2" />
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
          <circle cx="13" cy="8.5" r="4.2" fill="#ffffff" fillOpacity="0.95" />
          <path
            d="M5.5 21.5C5.5 17.6 8.8 15 13 15C17.2 15 20.5 17.6 20.5 21.5"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="7.5" r="2.2" fill="#f9c6dc" />
        </svg>
      );
    case 'team':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="3.4" fill="#ffffff" />
          <circle cx="17" cy="10.5" r="2.8" fill="#f9c6dc" />
          <path
            d="M4 21C4 17.8 6.4 15.6 9.5 15.6C12.6 15.6 15 17.8 15 21"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M15.5 16.5C18.5 16.5 21.5 18.2 21.5 21"
            stroke="#f9c6dc"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'audit':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <rect x="4.5" y="4" width="17" height="18" rx="4.5" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeWidth="2" />
          <path d="M9 12.5L11.8 15.2L17 9.8" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'schedule':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <circle cx="13" cy="13" r="8.5" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeWidth="2" />
          <path d="M13 8.5V13.2L16.2 15.2" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'rapid':
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M14.5 3.5L6.5 14H12.5L11.5 22.5L19.5 12H13.5L14.5 3.5Z"
            fill="#ffffff"
            stroke="#ffffff"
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
            fill="#ffffff"
            fillOpacity="0.25"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <path d="M9.8 12.8L12 15L16.4 10.6" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function Programme3DIcon({ iconKey }: { iconKey: ProgrammeIconKey }) {
  const id = useSvgPrefix(`prog-${iconKey}`);

  switch (iconKey) {
    case 'daily':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
