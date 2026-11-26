import React from 'react';
import { SG_ASPHALT, SG_BLUE, SG_RED } from './primitives';

/**
 * Shared Traffic Police Officer base standing on junction podium facing viewer:
 * - Viewer = FRONT of officer
 * - Officer's RIGHT shoulder is at x = 136 (viewer's left)
 * - Officer's LEFT shoulder is at x = 184 (viewer's right)
 */
const PoliceOfficerFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x="0" y="0" width="320" height="220" fill="#1E293B" />
    {/* Subtle road intersection backdrop */}
    <rect x="114" y="0" width="92" height="220" fill={SG_ASPHALT} />
    <rect x="0" y="92" width="320" height="68" fill={SG_ASPHALT} />
    {/* Orientation compass tags (purely spatial — never leaks STOP vs BECKON) */}
    <text x="160" y="18" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="700">
      BEHIND OFFICER
    </text>
    <text x="160" y="212" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="800">
      FRONT (FACING YOU)
    </text>
    {/* Pedestal */}
    <ellipse cx="160" cy="184" rx="34" ry="10" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
    {/* Legs */}
    <rect x="145" y="138" width="12" height="44" rx="4" fill="#0F172A" />
    <rect x="163" y="138" width="12" height="44" rx="4" fill="#0F172A" />
    {/* Torso + high-vis Traffic Police reflective vest */}
    <rect x="136" y="88" width="48" height="54" rx="10" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="1.5" />
    <line x1="144" y1="90" x2="144" y2="140" stroke="#FDE047" strokeWidth="5" />
    <line x1="176" y1="90" x2="176" y2="140" stroke="#FDE047" strokeWidth="5" />
    <line x1="137" y1="124" x2="183" y2="124" stroke="#FDE047" strokeWidth="5" />
    {/* Head + White Traffic Police helmet/cap */}
    <circle cx="160" cy="68" r="15" fill="#FDBA74" />
    <path d="M 141 64 Q 160 40 179 64 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
    <rect x="140" y="61" width="40" height="5" rx="2" fill="#0F172A" />
    {/* Arms injected per signal */}
    {children}
  </g>
);

/**
 * Shared Rear-View Right-Hand Drive (RHD) Car in Singapore's LEFT lane:
 * - Left kerb at x = 38; Left driving lane x = 38..264; Broken white centre line at x = 268
 * - Car rear spans x = 70..186; Driver sits on RIGHT seat (x = 156)
 * - Driver's RIGHT ARM extends out of the RIGHT WINDOW (x >= 184)!
 */
const RhdCarRearFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
    {/* Left grass & kerb (Singapore Keep Left!) */}
    <rect x="0" y="0" width="28" height="220" fill="#15803D" />
    <rect x="28" y="0" width="10" height="220" fill="#CBD5E1" />
    {/* Centre line on the RIGHT of our lane */}
    <line
      x1="286"
      y1="0"
      x2="286"
      y2="220"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeDasharray="20 16"
    />
    {/* Car shadow & tyres */}
    <ellipse cx="128" cy="184" rx="64" ry="10" fill="#0F172A" opacity="0.45" />
    <rect x="74" y="158" width="18" height="24" rx="4" fill="#0F172A" />
    <rect x="164" y="158" width="18" height="24" rx="4" fill="#0F172A" />
    {/* Car lower body */}
    <rect x="68" y="114" width="120" height="50" rx="12" fill={SG_BLUE} stroke="#FFFFFF" strokeWidth="2" />
    {/* Car upper cabin */}
    <path
      d="M 80 116 L 92 72 L 166 72 L 180 116 Z"
      fill="#2563EB"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Rear windshield showing RHD driver on the RIGHT seat! */}
    <polygon points="88,112 97,79 161,79 172,112" fill="#0F172A" />
    {/* Left passenger headrest */}
    <rect x="98" y="94" width="16" height="14" rx="4" fill="#334155" />
    {/* RIGHT seat Driver silhouette + steering wheel (RHD!) */}
    <circle cx="154" cy="94" r="9" fill="#FDBA74" />
    <path d="M 142 112 Q 154 102 166 112" fill="#1E40AF" />
    <circle cx="154" cy="108" r="8" fill="none" stroke="#94A3B8" strokeWidth="2.2" />
    {/* Tail lights & SG rear yellow/white licence plate */}
    <rect x="73" y="126" width="20" height="11" rx="3" fill={SG_RED} stroke="#FCA5A5" strokeWidth="1" />
    <rect x="163" y="126" width="20" height="11" rx="3" fill={SG_RED} stroke="#FCA5A5" strokeWidth="1" />
    <rect x="106" y="132" width="44" height="13" rx="2" fill="#FACC15" />
    <text x="128" y="142" textAnchor="middle" fill="#111827" fontSize="8.5" fontWeight="900">
      SGP RHD
    </text>
    {/* Driver's RIGHT arm extending out of RIGHT window */}
    {children}
  </g>
);

export function renderHandSignalSvg(visualId: string): React.ReactNode | null {
  switch (visualId) {
    // =========================================================================
    // 5 TRAFFIC POLICE SIGNALS
    // =========================================================================
    case 'signal-police-stop-front':
      return (
        <PoliceOfficerFrame>
          {/* Officer's RIGHT arm (viewer's left x=136) raised vertically, white palm facing FRONT */}
          <path
            d="M 138 96 L 128 52"
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Open white-gloved palm facing viewer */}
          <rect x="118" y="30" width="18" height="22" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="123" y1="31" x2="123" y2="40" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="127" y1="30" x2="127" y2="40" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="131" y1="31" x2="131" y2="40" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Officer's LEFT arm relaxed at side */}
          <line x1="184" y1="96" x2="190" y2="142" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
          <circle cx="191" cy="146" r="6" fill="#FFFFFF" />
        </PoliceOfficerFrame>
      );

    case 'signal-police-stop-behind':
      return (
        <PoliceOfficerFrame>
          {/* Officer's RIGHT arm relaxed at side */}
          <line x1="136" y1="96" x2="130" y2="142" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
          <circle cx="129" cy="146" r="6" fill="#FFFFFF" />
          {/* Officer's LEFT arm (viewer's right x=184) extended horizontally, palm facing BEHIND */}
          <line x1="184" y1="96" x2="246" y2="96" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
          <rect x="244" y="86" width="18" height="18" rx="5" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.8" />
          {/* Subtle arrow showing palm faces BEHIND (upward toward BEHIND OFFICER) */}
          <path d="M 253 80 L 253 56" stroke="#FBBF24" strokeWidth="3" strokeDasharray="4 3" />
          <polygon points="253,46 247,58 259,58" fill="#FBBF24" />
        </PoliceOfficerFrame>
      );

    case 'signal-police-stop-front-and-behind':
      return (
        <PoliceOfficerFrame>
          {/* BOTH: Right arm raised palm front + Left arm horizontal palm behind */}
          <path d="M 138 96 L 128 52" fill="none" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
          <rect x="118" y="30" width="18" height="22" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="184" y1="96" x2="246" y2="96" stroke="#1E3A8A" strokeWidth="12" strokeLinecap="round" />
          <rect x="244" y="86" width="18" height="18" rx="5" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M 253 80 L 253 56" stroke="#FBBF24" strokeWidth="3" strokeDasharray="4 3" />
          <polygon points="253,46 247,58 259,58" fill="#FBBF24" />
        </PoliceOfficerFrame>
      );

    case 'signal-police-beckon-right':
      return (
        <PoliceOfficerFrame>
          <text x="52" y="130" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="800">
            OFFICER&apos;S RIGHT
          </text>
          {/* Officer's RIGHT arm (viewer's left) sweeping inward from left toward chest */}
          <path
            d="M 136 96 L 94 98 L 118 70"
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="67" r="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          {/* Curved beckoning motion arc */}
          <path
            d="M 70 96 Q 82 56 118 54"
            fill="none"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <polygon points="126,54 114,48 114,60" fill="#34D399" />
          {/* Left arm relaxed */}
          <line x1="184" y1="96" x2="190" y2="142" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
          <circle cx="191" cy="146" r="6" fill="#FFFFFF" />
        </PoliceOfficerFrame>
      );

    case 'signal-police-beckon-left':
      return (
        <PoliceOfficerFrame>
          <text x="268" y="130" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="800">
            OFFICER&apos;S LEFT
          </text>
          {/* Right arm relaxed */}
          <line x1="136" y1="96" x2="130" y2="142" stroke="#1E3A8A" strokeWidth="11" strokeLinecap="round" />
          <circle cx="129" cy="146" r="6" fill="#FFFFFF" />
          {/* Officer's LEFT arm (viewer's right) sweeping inward toward chest */}
          <path
            d="M 184 96 L 226 98 L 202 70"
            fill="none"
            stroke="#1E3A8A"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="200" cy="67" r="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          {/* Curved beckoning motion arc */}
          <path
            d="M 250 96 Q 238 56 202 54"
            fill="none"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <polygon points="194,54 206,48 206,60" fill="#34D399" />
        </PoliceOfficerFrame>
      );

    // =========================================================================
    // 3 RIGHT-HAND DRIVE (RHD) DRIVER HAND SIGNALS (RIGHT ARM OUT RIGHT WINDOW!)
    // =========================================================================
    case 'signal-driver-slow-down-stop':
      return (
        <RhdCarRearFrame>
          {/* Ghost upper/lower arm positions + solid RIGHT arm moving UP & DOWN palm down */}
          <line x1="176" y1="98" x2="236" y2="76" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" opacity="0.32" />
          <line x1="176" y1="98" x2="236" y2="120" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" opacity="0.32" />
          <line x1="174" y1="98" x2="236" y2="98" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          {/* Flat palm facing DOWNWARDS */}
          <ellipse cx="244" cy="99" rx="11" ry="5" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Up-and-down double arrow */}
          <path d="M 264 68 Q 272 98 264 128" fill="none" stroke="#FACC15" strokeWidth="3.5" />
          <polygon points="262,58 256,71 270,70" fill="#FACC15" />
          <polygon points="262,138 256,125 270,126" fill="#FACC15" />
        </RhdCarRearFrame>
      );

    case 'signal-driver-turn-right':
      return (
        <RhdCarRearFrame>
          {/* RIGHT arm extended straight horizontally out of RIGHT window, stationary, palm forward */}
          <line x1="174" y1="96" x2="246" y2="96" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          {/* Open hand upright with thumb up & fingers pointing straight right */}
          <rect x="242" y="89" width="18" height="13" rx="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          <path d="M 245 89 L 247 80" stroke="#FDBA74" strokeWidth="4.5" strokeLinecap="round" />
          {/* Steady horizontal indicator arrow */}
          <line x1="196" y1="74" x2="262" y2="74" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="272,74 260,68 260,80" fill="#38BDF8" />
        </RhdCarRearFrame>
      );

    case 'signal-driver-ready-to-be-overtaken':
      return (
        <RhdCarRearFrame>
          {/* RIGHT arm extended out of RIGHT window below shoulder level, waving backward & forward */}
          <line x1="174" y1="100" x2="222" y2="124" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" opacity="0.32" />
          <line x1="174" y1="100" x2="236" y2="112" stroke="#FDBA74" strokeWidth="10" strokeLinecap="round" />
          <ellipse cx="242" cy="113" rx="9" ry="7" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.5" />
          {/* Forward-and-backward sweeping wave arc below shoulder level */}
          <path
            d="M 214 136 Q 248 138 264 94"
            fill="none"
            stroke="#34D399"
            strokeWidth="3.8"
          />
          <polygon points="267,84 257,95 269,99" fill="#34D399" />
          <polygon points="204,135 217,130 216,142" fill="#34D399" />
        </RhdCarRearFrame>
      );

    default:
      return null;
  }
}
