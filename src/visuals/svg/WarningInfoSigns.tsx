import React from 'react';
import {
  ClockwiseRoundaboutArrows,
  SG_AMBER,
  SG_BLUE,
  SG_GREEN,
  SG_RED,
  WarningRedTriangle,
} from './primitives';

export function renderWarningOrInfoSign(visualId: string): React.ReactNode | null {
  switch (visualId) {
    // =========================================================================
    // WARNING SIGNS (25)
    // =========================================================================
    case 'sign-roundabout-ahead':
      return (
        <WarningRedTriangle>
          {/* Strictly CLOCKWISE black circulating arrows */}
          <ClockwiseRoundaboutArrows cx={100} cy={117} r={25} color="#111827" strokeWidth={7} />
        </WarningRedTriangle>
      );

    case 'sign-two-way-traffic':
      return (
        <WarningRedTriangle>
          {/* LHT: Forward UP arrow on LEFT, Oncoming DOWN arrow on RIGHT! */}
          <line x1="85" y1="145" x2="85" y2="92" stroke="#111827" strokeWidth="8" strokeLinecap="round" />
          <polygon points="85,74 73,95 97,95" fill="#111827" />
          <line x1="115" y1="78" x2="115" y2="131" stroke="#111827" strokeWidth="8" strokeLinecap="round" />
          <polygon points="115,149 103,128 127,128" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-road-narrows-both':
      return (
        <WarningRedTriangle>
          <path
            d="M 76 148 L 76 122 L 90 102 L 90 78 M 124 148 L 124 122 L 110 102 L 110 78"
            fill="none"
            stroke="#111827"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-road-narrows-left':
      return (
        <WarningRedTriangle>
          {/* Left side bends inward, right side stays straight */}
          <path
            d="M 76 148 L 76 122 L 96 100 L 96 78 M 118 148 L 118 78"
            fill="none"
            stroke="#111827"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-road-narrows-right':
      return (
        <WarningRedTriangle>
          {/* Right side bends inward, left side stays straight */}
          <path
            d="M 82 148 L 82 78 M 124 148 L 124 122 L 104 100 L 104 78"
            fill="none"
            stroke="#111827"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-slippery-road':
      return (
        <WarningRedTriangle>
          {/* Car rear + wavy skid tracks */}
          <g transform="translate(100, 96) rotate(-8)">
            <rect x="-18" y="-8" width="36" height="16" rx="4" fill="#111827" />
            <polygon points="-13,-8 -9,-18 9,-18 13,-8" fill="#111827" />
            <polygon points="-9,-8 -6,-15 6,-15 9,-8" fill="#FFFFFF" />
            <rect x="-16" y="8" width="6" height="5" fill="#111827" />
            <rect x="10" y="8" width="6" height="5" fill="#111827" />
          </g>
          <path
            d="M 84 114 C 72 124, 98 134, 76 147 M 112 114 C 100 124, 126 134, 104 147"
            fill="none"
            stroke="#111827"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-road-hump':
      return (
        <WarningRedTriangle>
          {/* Single rounded speed hump */}
          <path
            d="M 56 142 L 74 142 Q 100 102 126 142 L 144 142 Z"
            fill="#111827"
          />
          <line x1="54" y1="142" x2="146" y2="142" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
        </WarningRedTriangle>
      );

    case 'sign-uneven-road':
      return (
        <WarningRedTriangle>
          {/* Double humps = Uneven road */}
          <path
            d="M 54 142 L 64 142 Q 81 110 98 138 Q 100 141 102 138 Q 119 110 136 142 L 146 142 Z"
            fill="#111827"
          />
          <line x1="52" y1="142" x2="148" y2="142" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
        </WarningRedTriangle>
      );

    case 'sign-steep-descent':
      return (
        <WarningRedTriangle>
          {/* Downward slope left-to-right + car descending */}
          <polygon points="50,148 50,104 148,148" fill="#111827" />
          <g transform="translate(103, 114) rotate(24)">
            <rect x="-15" y="-8" width="30" height="11" rx="3" fill="#111827" />
            <polygon points="-9,-8 -4,-15 7,-15 11,-8" fill="#111827" />
            <circle cx="-9" cy="5" r="4" fill="#111827" />
            <circle cx="9" cy="5" r="4" fill="#111827" />
          </g>
        </WarningRedTriangle>
      );

    case 'sign-steep-ascent':
      return (
        <WarningRedTriangle>
          {/* Upward slope left-to-right + car ascending */}
          <polygon points="52,148 150,104 150,148" fill="#111827" />
          <g transform="translate(97, 114) rotate(-24)">
            <rect x="-15" y="-8" width="30" height="11" rx="3" fill="#111827" />
            <polygon points="-11,-8 -7,-15 4,-15 9,-8" fill="#111827" />
            <circle cx="-9" cy="5" r="4" fill="#111827" />
            <circle cx="9" cy="5" r="4" fill="#111827" />
          </g>
        </WarningRedTriangle>
      );

    case 'sign-pedestrian-crossing-ahead':
      return (
        <WarningRedTriangle>
          <circle cx="102" cy="78" r="8" fill="#111827" />
          <path
            d="M 101 88 L 98 112 M 100 94 L 86 108 M 100 94 L 114 106 M 98 112 L 85 136 M 98 112 L 112 136"
            fill="none"
            stroke="#111827"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          {/* Zebra stripes */}
          <line x1="56" y1="144" x2="70" y2="144" stroke="#111827" strokeWidth="5" />
          <line x1="78" y1="144" x2="94" y2="144" stroke="#111827" strokeWidth="5" />
          <line x1="104" y1="144" x2="120" y2="144" stroke="#111827" strokeWidth="5" />
          <line x1="128" y1="144" x2="142" y2="144" stroke="#111827" strokeWidth="5" />
        </WarningRedTriangle>
      );

    case 'sign-children-crossing':
      return (
        <WarningRedTriangle>
          {/* Older child */}
          <circle cx="88" cy="84" r="7.5" fill="#111827" />
          <path
            d="M 88 93 L 86 116 M 87 98 L 74 110 M 87 98 L 103 110 M 86 116 L 75 140 M 86 116 L 97 139"
            fill="none"
            stroke="#111827"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          {/* Smaller child holding hand / running */}
          <circle cx="116" cy="96" r="6.5" fill="#111827" />
          <path
            d="M 116 104 L 115 122 M 115 108 L 103 110 M 115 108 L 126 118 M 115 122 L 106 142 M 115 122 L 125 141"
            fill="none"
            stroke="#111827"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-elderly-blind-crossing':
      return (
        <WarningRedTriangle>
          {/* Stooped senior pedestrian with walking stick / cane */}
          <circle cx="96" cy="82" r="8" fill="#111827" />
          <path
            d="M 94 91 Q 84 104 88 118 M 90 99 L 112 110 M 88 118 L 78 143 M 88 118 L 101 143"
            fill="none"
            stroke="#111827"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          {/* Walking stick */}
          <line x1="112" y1="110" x2="122" y2="144" stroke="#111827" strokeWidth="4.5" strokeLinecap="round" />
        </WarningRedTriangle>
      );

    case 'sign-traffic-signals-ahead':
      return (
        <WarningRedTriangle>
          <rect x="86" y="72" width="28" height="76" rx="8" fill="#111827" />
          <circle cx="100" cy="88" r="8.5" fill={SG_RED} />
          <circle cx="100" cy="110" r="8.5" fill={SG_AMBER} />
          <circle cx="100" cy="132" r="8.5" fill="#10B981" />
        </WarningRedTriangle>
      );

    case 'sign-crossroads':
      return (
        <WarningRedTriangle>
          <line x1="100" y1="74" x2="100" y2="146" stroke="#111827" strokeWidth="14" />
          <line x1="66" y1="114" x2="134" y2="114" stroke="#111827" strokeWidth="14" />
        </WarningRedTriangle>
      );

    case 'sign-t-junction':
      return (
        <WarningRedTriangle>
          <line x1="66" y1="94" x2="134" y2="94" stroke="#111827" strokeWidth="14" strokeLinecap="butt" />
          <line x1="100" y1="94" x2="100" y2="146" stroke="#111827" strokeWidth="14" strokeLinecap="butt" />
        </WarningRedTriangle>
      );

    case 'sign-staggered-junction':
      return (
        <WarningRedTriangle>
          {/* Main vertical road with staggered left & right side roads */}
          <line x1="100" y1="72" x2="100" y2="148" stroke="#111827" strokeWidth="14" />
          <line x1="70" y1="124" x2="100" y2="124" stroke="#111827" strokeWidth="9" />
          <line x1="100" y1="98" x2="130" y2="98" stroke="#111827" strokeWidth="9" />
        </WarningRedTriangle>
      );

    case 'sign-merging-left':
      return (
        <WarningRedTriangle>
          <line x1="106" y1="146" x2="106" y2="86" stroke="#111827" strokeWidth="11" strokeLinecap="round" />
          <polygon points="106,68 91,92 121,92" fill="#111827" />
          <path
            d="M 76 142 Q 92 122 106 112"
            fill="none"
            stroke="#111827"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-merging-right':
      return (
        <WarningRedTriangle>
          <line x1="94" y1="146" x2="94" y2="86" stroke="#111827" strokeWidth="11" strokeLinecap="round" />
          <polygon points="94,68 79,92 109,92" fill="#111827" />
          <path
            d="M 124 142 Q 108 122 94 112"
            fill="none"
            stroke="#111827"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        </WarningRedTriangle>
      );

    case 'sign-sharp-bend-left':
      return (
        <WarningRedTriangle>
          <path
            d="M 114 146 L 114 112 Q 114 92 92 92 L 78 92"
            fill="none"
            stroke="#111827"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <polygon points="62,92 84,77 84,107" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-sharp-bend-right':
      return (
        <WarningRedTriangle>
          <path
            d="M 86 146 L 86 112 Q 86 92 108 92 L 122 92"
            fill="none"
            stroke="#111827"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <polygon points="138,92 116,77 116,107" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-double-bend-left':
      return (
        <WarningRedTriangle>
          {/* Zigs LEFT first, then back RIGHT going up */}
          <path
            d="M 112 146 L 112 128 L 88 110 L 88 92"
            fill="none"
            stroke="#111827"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="88,72 74,95 102,95" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-road-works':
      return (
        <WarningRedTriangle fill="#FEF3C7">
          {/* Worker shovelling pile of earth */}
          <circle cx="88" cy="84" r="7.5" fill="#111827" />
          <path
            d="M 88 93 L 84 116 M 86 98 L 106 112 M 84 116 L 74 142 M 84 116 L 96 142"
            fill="none"
            stroke="#111827"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Shovel + mound */}
          <line x1="78" y1="102" x2="116" y2="128" stroke="#111827" strokeWidth="4.5" />
          <polygon points="108,143 126,120 144,143" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-falling-rocks':
      return (
        <WarningRedTriangle>
          {/* Cliff on right/left + tumbling boulders */}
          <polygon points="146,146 146,78 116,78 104,114 114,146" fill="#111827" />
          <circle cx="96" cy="96" r="5" fill="#111827" />
          <circle cx="88" cy="116" r="6" fill="#111827" />
          <polygon points="68,144 76,133 86,140 82,146" fill="#111827" />
          <circle cx="98" cy="140" r="6.5" fill="#111827" />
        </WarningRedTriangle>
      );

    case 'sign-low-flying-aircraft':
      return (
        <WarningRedTriangle>
          {/* Jet silhouette angled across triangle */}
          <g transform="translate(100, 114) rotate(-25)">
            <path
              d="M -34 0 L 28 0 Q 38 0 40 0 M -4 0 L -14 -28 L -4 -28 L 12 0 Z M -4 0 L -14 28 L -4 28 L 12 0 Z M -28 0 L -36 -13 L -28 -13 L -20 0 Z M -28 0 L -36 13 L -28 13 L -20 0 Z"
              fill="#111827"
              stroke="#111827"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <rect x="-32" y="-5" width="66" height="10" rx="5" fill="#111827" />
          </g>
        </WarningRedTriangle>
      );

    // =========================================================================
    // INFO / EXPRESSWAY / ZONE SIGNS (15)
    // =========================================================================
    case 'sign-one-way-left':
      return (
        <g>
          <rect x="16" y="54" width="168" height="92" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="22" y="60" width="156" height="80" rx="8" fill={SG_BLUE} />
          <line x1="152" y1="100" x2="72" y2="100" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
          <polygon points="40,100 80,72 80,128" fill="#FFFFFF" />
        </g>
      );

    case 'sign-one-way-ahead':
      return (
        <g>
          <rect x="46" y="16" width="108" height="168" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="52" y="22" width="96" height="156" rx="8" fill={SG_BLUE} />
          <line x1="100" y1="154" x2="100" y2="72" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
          <polygon points="100,38 72,80 128,80" fill="#FFFFFF" />
        </g>
      );

    case 'sign-u-turn-allowed':
      return (
        <g>
          <rect x="34" y="18" width="132" height="164" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="40" y="24" width="120" height="152" rx="8" fill={SG_BLUE} />
          {/* LHT U-turn Permitted: curves RIGHT across central divider */}
          <path
            d="M 76 132 L 76 74 A 24 24 0 0 1 124 74 L 124 108"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <polygon points="124,132 106,104 142,104" fill="#FFFFFF" />
          <text
            x="100"
            y="162"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="19"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            U-TURN
          </text>
        </g>
      );

    case 'sign-expressway-start':
      return (
        <g>
          <rect x="28" y="18" width="144" height="164" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="34" y="24" width="132" height="152" rx="8" fill={SG_GREEN} />
          {/* Dual carriageway perspective + overpass bridge */}
          <polygon points="56,164 84,42 95,42 78,164" fill="#FFFFFF" />
          <polygon points="144,164 116,42 105,42 122,164" fill="#FFFFFF" />
          {/* Overpass bridge */}
          <rect x="44" y="76" width="112" height="14" rx="2" fill={SG_GREEN} />
          <path d="M 44 76 L 156 76 M 44 90 L 156 90" stroke="#FFFFFF" strokeWidth="5" />
        </g>
      );

    case 'sign-expressway-end':
      return (
        <g>
          <rect x="28" y="18" width="144" height="164" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="34" y="24" width="132" height="152" rx="8" fill={SG_GREEN} />
          <polygon points="56,164 84,42 95,42 78,164" fill="#FFFFFF" />
          <polygon points="144,164 116,42 105,42 122,164" fill="#FFFFFF" />
          <rect x="44" y="76" width="112" height="14" rx="2" fill={SG_GREEN} />
          <path d="M 44 76 L 156 76 M 44 90 L 156 90" stroke="#FFFFFF" strokeWidth="5" />
          {/* Diagonal red cancellation bar */}
          <line x1="40" y1="168" x2="160" y2="32" stroke={SG_RED} strokeWidth="16" strokeLinecap="butt" />
        </g>
      );

    case 'sign-erp-gantry':
      return (
        <g>
          {/* Iconic Singapore overhead blue ERP gantry sign */}
          <rect x="24" y="64" width="12" height="114" rx="3" fill="#64748B" />
          <rect x="164" y="64" width="12" height="114" rx="3" fill="#64748B" />
          <rect x="18" y="34" width="164" height="68" rx="12" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="3" />
          <ellipse cx="100" cy="68" rx="56" ry="24" fill="#FACC15" opacity="0.18" />
          <text
            x="100"
            y="81"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="42"
            fontWeight="900"
            letterSpacing="4"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ERP
          </text>
          {/* Sensors under gantry */}
          <rect x="64" y="102" width="16" height="8" rx="2" fill="#334155" />
          <rect x="120" y="102" width="16" height="8" rx="2" fill="#334155" />
          {/* Road lanes below */}
          <polygon points="44,178 72,130 128,130 156,178" fill="#334155" />
          <line x1="100" y1="134" x2="100" y2="174" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="7 6" />
        </g>
      );

    case 'sign-silver-zone':
      return (
        <g>
          <rect x="28" y="16" width="144" height="168" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
          {/* Silver/amber header band */}
          <rect x="34" y="22" width="132" height="36" rx="6" fill="#F59E0B" />
          <text
            x="100"
            y="46"
            textAnchor="middle"
            fill="#111827"
            fontSize="17"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            SILVER ZONE
          </text>
          {/* Speed limit 40 + elderly pedestrian icon */}
          <circle cx="76" cy="116" r="32" fill="#FFFFFF" stroke={SG_RED} strokeWidth="8" />
          <text
            x="76"
            y="127"
            textAnchor="middle"
            fill="#111827"
            fontSize="30"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            40
          </text>
          <circle cx="132" cy="88" r="7" fill="#334155" />
          <path
            d="M 130 97 Q 124 110 127 122 M 128 103 L 143 114 M 127 122 L 120 144 M 127 122 L 136 144"
            fill="none"
            stroke="#334155"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <line x1="143" y1="114" x2="149" y2="144" stroke="#334155" strokeWidth="3.5" />
        </g>
      );

    case 'sign-school-zone':
      return (
        <g>
          <rect x="28" y="16" width="144" height="168" rx="12" fill="#FEF08A" stroke="#111827" strokeWidth="3" />
          {/* Red gateway header */}
          <rect x="34" y="22" width="132" height="34" rx="6" fill={SG_RED} />
          <text
            x="100"
            y="45"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            SCHOOL ZONE
          </text>
          {/* Flashing twin amber beacons + 40 circle */}
          <circle cx="52" cy="76" r="8" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="148" cy="76" r="8" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <circle cx="100" cy="118" r="34" fill="#FFFFFF" stroke={SG_RED} strokeWidth="9" />
          <text
            x="100"
            y="130"
            textAnchor="middle"
            fill="#111827"
            fontSize="34"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            40
          </text>
          <text
            x="100"
            y="172"
            textAnchor="middle"
            fill="#111827"
            fontSize="13"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            SLOW DOWN
          </text>
        </g>
      );

    case 'sign-hospital':
      return (
        <g>
          <rect x="34" y="22" width="132" height="156" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="40" y="28" width="120" height="144" rx="10" fill={SG_BLUE} />
          <path
            d="M 70 58 L 86 58 L 86 92 L 114 92 L 114 58 L 130 58 L 130 142 L 114 142 L 114 108 L 86 108 L 86 142 L 70 142 Z"
            fill="#FFFFFF"
          />
        </g>
      );

    case 'sign-parking':
      return (
        <g>
          <rect x="30" y="30" width="140" height="140" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="36" y="36" width="128" height="128" rx="12" fill={SG_BLUE} />
          <text
            x="100"
            y="132"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="94"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            P
          </text>
        </g>
      );

    case 'sign-rain-shelter-motorcyclists':
      return (
        <g>
          <rect x="26" y="22" width="148" height="156" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="32" y="28" width="136" height="144" rx="10" fill={SG_BLUE} />
          {/* Raindrops */}
          <line x1="58" y1="44" x2="52" y2="56" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="84" y1="40" x2="78" y2="52" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="114" y1="40" x2="108" y2="52" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="142" y1="44" x2="136" y2="56" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          {/* Shelter roof */}
          <polyline
            points="48,86 100,56 152,86"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Motorcyclist silhouette underneath */}
          <circle cx="76" cy="134" r="13" fill="none" stroke="#FFFFFF" strokeWidth="5.5" />
          <circle cx="126" cy="134" r="13" fill="none" stroke="#FFFFFF" strokeWidth="5.5" />
          <circle cx="96" cy="92" r="7.5" fill="#FFFFFF" />
          <path
            d="M 76 134 L 94 114 L 118 114 L 126 134 M 96 101 L 94 118 M 96 104 L 114 108"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'sign-dead-end':
      return (
        <g>
          <rect x="36" y="22" width="128" height="156" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="42" y="28" width="116" height="144" rx="10" fill={SG_BLUE} />
          {/* White vertical road stem + red dead-end bar */}
          <rect x="88" y="72" width="24" height="86" fill="#FFFFFF" />
          <rect x="60" y="50" width="80" height="24" fill="#FFFFFF" />
          <rect x="64" y="54" width="72" height="16" fill={SG_RED} />
        </g>
      );

    case 'sign-bus-stop':
      return (
        <g>
          <rect x="32" y="20" width="136" height="160" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="38" y="26" width="124" height="148" rx="10" fill={SG_BLUE} />
          {/* Front/side bus icon */}
          <rect x="58" y="48" width="84" height="62" rx="10" fill="#FFFFFF" />
          <rect x="65" y="56" width="70" height="26" rx="4" fill={SG_BLUE} />
          <circle cx="74" cy="98" r="5.5" fill={SG_BLUE} />
          <circle cx="126" cy="98" r="5.5" fill={SG_BLUE} />
          <rect x="68" y="110" width="12" height="8" rx="2" fill="#FFFFFF" />
          <rect x="120" y="110" width="12" height="8" rx="2" fill="#FFFFFF" />
          <text
            x="100"
            y="152"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="21"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            BUS STOP
          </text>
        </g>
      );

    case 'sign-taxi-stand':
      return (
        <g>
          <rect x="32" y="24" width="136" height="152" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="38" y="30" width="124" height="140" rx="10" fill={SG_BLUE} />
          {/* Taxi roof lamp + car front */}
          <rect x="84" y="48" width="32" height="12" rx="4" fill="#FACC15" />
          <path d="M 68 82 L 78 62 L 122 62 L 132 82 Z" fill="#FFFFFF" />
          <polygon points="75,80 82,66 118,66 125,80" fill={SG_BLUE} />
          <rect x="60" y="80" width="80" height="28" rx="8" fill="#FFFFFF" />
          <circle cx="74" cy="94" r="5.5" fill="#FACC15" />
          <circle cx="126" cy="94" r="5.5" fill="#FACC15" />
          <rect x="68" y="108" width="12" height="8" rx="2" fill="#FFFFFF" />
          <rect x="120" y="108" width="12" height="8" rx="2" fill="#FFFFFF" />
          <text
            x="100"
            y="150"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="26"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            TAXI
          </text>
        </g>
      );

    case 'sign-amber-beacon':
      return (
        <g>
          {/* Flashing amber warning beacon on dark signal housing */}
          <rect x="94" y="138" width="12" height="46" rx="2" fill="#475569" />
          <rect x="66" y="38" width="68" height="102" rx="20" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
          {/* Glow & flashing rays */}
          <circle cx="100" cy="89" r="34" fill="#FBBF24" opacity="0.24" />
          <circle cx="100" cy="89" r="22" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
          <circle cx="93" cy="82" r="6" fill="#FEF9C3" opacity="0.85" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="100"
              y1="30"
              x2="100"
              y2="18"
              stroke="#F59E0B"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 100 89)`}
            />
          ))}
        </g>
      );

    default:
      return null;
  }
}
