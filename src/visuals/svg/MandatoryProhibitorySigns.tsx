import React from 'react';
import {
  ClockwiseRoundaboutArrows,
  MandatoryBlueCircle,
  ProhibitoryRedCircle,
  SG_BLUE,
  SG_RED,
} from './primitives';

export function renderMandatoryOrProhibitorySign(visualId: string): React.ReactNode | null {
  switch (visualId) {
    // =========================================================================
    // MANDATORY SIGNS (11)
    // =========================================================================
    case 'sign-stop':
      return (
        <g>
          {/* Red Octagon with white border */}
          <polygon
            points="66,18 134,18 182,66 182,134 134,182 66,182 18,134 18,66"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <polygon
            points="69,25 131,25 175,69 175,131 131,175 69,175 25,131 25,69"
            fill={SG_RED}
          />
          <text
            x="100"
            y="116"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="46"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            STOP
          </text>
        </g>
      );

    case 'sign-give-way':
      return (
        <g>
          {/* Inverted white equilateral triangle with thick red border */}
          <polygon
            points="16,32 184,32 100,180"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="25,39 175,39 100,170"
            fill="#FFFFFF"
            stroke={SG_RED}
            strokeWidth="15"
            strokeLinejoin="round"
          />
          <text
            x="100"
            y="74"
            textAnchor="middle"
            fill="#111827"
            fontSize="21"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            GIVE
          </text>
          <text
            x="100"
            y="98"
            textAnchor="middle"
            fill="#111827"
            fontSize="21"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            WAY
          </text>
        </g>
      );

    case 'sign-keep-left':
      return (
        <MandatoryBlueCircle>
          {/* Downward-left 45 deg compulsory arrow */}
          <line
            x1="132"
            y1="68"
            x2="76"
            y2="124"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <polygon points="58,142 66,100 100,134" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-keep-right':
      return (
        <MandatoryBlueCircle>
          {/* Downward-right 45 deg compulsory arrow */}
          <line
            x1="68"
            y1="68"
            x2="124"
            y2="124"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <polygon points="142,142 100,134 134,100" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-turn-left':
      return (
        <MandatoryBlueCircle>
          <line
            x1="146"
            y1="100"
            x2="74"
            y2="100"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <polygon points="46,100 84,74 84,126" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-turn-right':
      return (
        <MandatoryBlueCircle>
          <line
            x1="54"
            y1="100"
            x2="126"
            y2="100"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <polygon points="154,100 116,74 116,126" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-ahead-only':
      return (
        <MandatoryBlueCircle>
          <line
            x1="100"
            y1="148"
            x2="100"
            y2="74"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <polygon points="100,44 74,84 126,84" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-turn-left-ahead':
      return (
        <MandatoryBlueCircle>
          <path
            d="M 118 148 L 118 104 Q 118 82 96 82 L 74 82"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <polygon points="48,82 82,59 82,105" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-turn-right-ahead':
      return (
        <MandatoryBlueCircle>
          <path
            d="M 82 148 L 82 104 Q 82 82 104 82 L 126 82"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <polygon points="152,82 118,59 118,105" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-split-way':
      return (
        <MandatoryBlueCircle>
          {/* Pass on either side: two downward-diverging arrows */}
          <path
            d="M 100 62 L 66 122"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <polygon points="52,142 56,106 86,124" fill="#FFFFFF" />
          <path
            d="M 100 62 L 134 122"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <polygon points="148,142 114,124 144,106" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    case 'sign-mini-roundabout':
      return (
        <MandatoryBlueCircle>
          {/* Strictly CLOCKWISE white circulating arrows */}
          <ClockwiseRoundaboutArrows cx={100} cy={100} r={42} color="#FFFFFF" strokeWidth={10} />
          <circle cx="100" cy="100" r="9" fill="#FFFFFF" />
        </MandatoryBlueCircle>
      );

    // =========================================================================
    // PROHIBITORY SIGNS (20)
    // =========================================================================
    case 'sign-no-entry':
      return (
        <g>
          <circle cx="100" cy="100" r="84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="100" cy="100" r="76" fill={SG_RED} />
          <rect x="40" y="84" width="120" height="32" rx="4" fill="#FFFFFF" />
        </g>
      );

    case 'sign-no-left-turn':
      return (
        <ProhibitoryRedCircle slash>
          <path
            d="M 118 140 L 118 98 Q 118 78 98 78 L 74 78"
            fill="none"
            stroke="#111827"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <polygon points="52,78 80,59 80,97" fill="#111827" />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-right-turn':
      return (
        <ProhibitoryRedCircle slash>
          <path
            d="M 82 140 L 82 98 Q 82 78 102 78 L 126 78"
            fill="none"
            stroke="#111827"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <polygon points="148,78 120,59 120,97" fill="#111827" />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-u-turn':
      return (
        <ProhibitoryRedCircle slash>
          {/* LHT U-turn bends RIGHT over the central median! */}
          <path
            d="M 78 138 L 78 84 A 22 22 0 0 1 122 84 L 122 118"
            fill="none"
            stroke="#111827"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <polygon points="122,142 104,114 140,114" fill="#111827" />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-overtaking':
      return (
        <ProhibitoryRedCircle>
          {/* Left car (black, normal driving lane in SG LHT) */}
          <g transform="translate(74, 106)">
            <rect x="-18" y="-12" width="36" height="22" rx="5" fill="#111827" />
            <polygon points="-13,-12 -8,-23 8,-23 13,-12" fill="#111827" />
            <polygon points="-10,-12 -6,-20 6,-20 10,-12" fill="#FFFFFF" />
            <rect x="-16" y="10" width="7" height="5" rx="1" fill="#111827" />
            <rect x="9" y="10" width="7" height="5" rx="1" fill="#111827" />
          </g>
          {/* Right car (RED, illegal overtaking car on right in SG LHT) */}
          <g transform="translate(126, 106)">
            <rect x="-18" y="-12" width="36" height="22" rx="5" fill={SG_RED} />
            <polygon points="-13,-12 -8,-23 8,-23 13,-12" fill={SG_RED} />
            <polygon points="-10,-12 -6,-20 6,-20 10,-12" fill="#FFFFFF" />
            <rect x="-16" y="10" width="7" height="5" rx="1" fill={SG_RED} />
            <rect x="9" y="10" width="7" height="5" rx="1" fill={SG_RED} />
          </g>
        </ProhibitoryRedCircle>
      );

    case 'sign-speed-limit-40':
    case 'sign-speed-limit-50':
    case 'sign-speed-limit-60':
    case 'sign-speed-limit-70':
    case 'sign-speed-limit-80':
    case 'sign-speed-limit-90': {
      const speed = visualId.replace('sign-speed-limit-', '');
      return (
        <ProhibitoryRedCircle>
          <text
            x="100"
            y="121"
            textAnchor="middle"
            fill="#111827"
            fontSize="62"
            fontWeight="900"
            letterSpacing="-2"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            {speed}
          </text>
        </ProhibitoryRedCircle>
      );
    }

    case 'sign-no-waiting':
      return (
        <ProhibitoryRedCircle fill={SG_BLUE} slash />
      );

    case 'sign-no-stopping':
      return (
        <ProhibitoryRedCircle fill={SG_BLUE} slash>
          {/* Second diagonal slash forming red X cross over blue disc */}
          <line
            x1="149"
            y1="51"
            x2="51"
            y2="149"
            stroke={SG_RED}
            strokeWidth="15"
            strokeLinecap="butt"
          />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-horn':
      return (
        <ProhibitoryRedCircle slash>
          {/* Classic bugle / horn silhouette */}
          <path
            d="M 55 96 L 96 96 L 136 74 L 136 126 L 96 104 L 55 104 Z"
            fill="#111827"
          />
          <rect x="50" y="92" width="8" height="16" rx="3" fill="#111827" />
          <path
            d="M 68 104 C 68 120, 92 120, 92 104"
            fill="none"
            stroke="#111827"
            strokeWidth="6"
          />
          <path
            d="M 144 86 Q 151 100 144 114"
            fill="none"
            stroke="#111827"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </ProhibitoryRedCircle>
      );

    case 'sign-height-limit-4-5m':
      return (
        <ProhibitoryRedCircle>
          {/* Top & bottom inward pointers = HEIGHT limit */}
          <polygon points="100,59 84,41 116,41" fill="#111827" />
          <polygon points="100,141 84,159 116,159" fill="#111827" />
          <text
            x="100"
            y="112"
            textAnchor="middle"
            fill="#111827"
            fontSize="36"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            4.5m
          </text>
        </ProhibitoryRedCircle>
      );

    case 'sign-width-limit-2-3m':
      return (
        <ProhibitoryRedCircle>
          {/* Left & right inward pointers = WIDTH limit */}
          <polygon points="56,100 39,84 39,116" fill="#111827" />
          <polygon points="144,100 161,84 161,116" fill="#111827" />
          <text
            x="100"
            y="111"
            textAnchor="middle"
            fill="#111827"
            fontSize="31"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            2.3m
          </text>
        </ProhibitoryRedCircle>
      );

    case 'sign-weight-limit-10t':
      return (
        <ProhibitoryRedCircle>
          {/* Lorry silhouette + 10T */}
          <rect x="58" y="68" width="56" height="32" rx="3" fill="#111827" />
          <path d="M 116 78 L 132 78 L 140 90 L 140 100 L 116 100 Z" fill="#111827" />
          <polygon points="120,81 130,81 135,89 120,89" fill="#FFFFFF" />
          <circle cx="74" cy="104" r="7" fill="#111827" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="126" cy="104" r="7" fill="#111827" stroke="#FFFFFF" strokeWidth="2" />
          <text
            x="100"
            y="139"
            textAnchor="middle"
            fill="#111827"
            fontSize="28"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            10T
          </text>
        </ProhibitoryRedCircle>
      );

    case 'sign-no-pedestrians':
      return (
        <ProhibitoryRedCircle slash>
          <circle cx="100" cy="64" r="10" fill="#111827" />
          <path
            d="M 100 76 L 98 106 M 99 82 L 80 99 M 99 82 L 118 98 M 98 106 L 83 138 M 98 106 L 114 138"
            fill="none"
            stroke="#111827"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-bicycles':
      return (
        <ProhibitoryRedCircle slash>
          <circle cx="74" cy="114" r="17" fill="none" stroke="#111827" strokeWidth="6" />
          <circle cx="126" cy="114" r="17" fill="none" stroke="#111827" strokeWidth="6" />
          <path
            d="M 74 114 L 94 88 L 120 88 L 100 114 Z M 94 88 L 89 78 M 84 78 L 96 78 M 120 88 L 126 114 M 120 88 L 116 76 L 126 76"
            fill="none"
            stroke="#111827"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </ProhibitoryRedCircle>
      );

    case 'sign-no-lorries':
      return (
        <ProhibitoryRedCircle slash>
          <rect x="54" y="78" width="58" height="36" rx="3" fill="#111827" />
          <path d="M 115 88 L 133 88 L 143 102 L 143 114 L 115 114 Z" fill="#111827" />
          <polygon points="119,92 130,92 137,101 119,101" fill="#FFFFFF" />
          <circle cx="72" cy="118" r="8.5" fill="#111827" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="128" cy="118" r="8.5" fill="#111827" stroke="#FFFFFF" strokeWidth="2.5" />
        </ProhibitoryRedCircle>
      );

    default:
      return null;
  }
}
