import React from 'react';

export const SG_BLUE = '#0055A5';
export const SG_RED = '#DC2626';
export const SG_GREEN = '#047857';
export const SG_AMBER = '#F59E0B';
export const SG_ASPHALT = '#334155';
export const SG_KERB = '#94A3B8';

export const MandatoryBlueCircle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <circle cx="100" cy="100" r="84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <circle cx="100" cy="100" r="76" fill={SG_BLUE} />
    {children}
  </g>
);

export const ProhibitoryRedCircle: React.FC<{
  children?: React.ReactNode;
  slash?: boolean;
  fill?: string;
}> = ({ children, slash = false, fill = '#FFFFFF' }) => (
  <g>
    <circle cx="100" cy="100" r="84" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <circle cx="100" cy="100" r="70" fill={fill} stroke={SG_RED} strokeWidth="16" />
    {children}
    {slash && (
      <line
        x1="51"
        y1="51"
        x2="149"
        y2="149"
        stroke={SG_RED}
        strokeWidth="15"
        strokeLinecap="butt"
      />
    )}
  </g>
);

export const WarningRedTriangle: React.FC<{
  children: React.ReactNode;
  fill?: string;
}> = ({ children, fill = '#FFFFFF' }) => (
  <g>
    <polygon
      points="100,16 186,166 14,166"
      fill="#FFFFFF"
      stroke="#CBD5E1"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <polygon
      points="100,25 178,160 22,160"
      fill={fill}
      stroke={SG_RED}
      strokeWidth="14"
      strokeLinejoin="round"
    />
    {children}
  </g>
);

/**
 * Strictly CLOCKWISE circulating 3-arrow roundabout symbol for Singapore LHT!
 * Base arc sweeps from -104 deg (11:30) through -90 deg (12:00) to -22 deg (2:20)
 * with sweep-flag=1 (CLOCKWISE in SVG screen space), repeated at +120 and +240 deg.
 */
export const ClockwiseRoundaboutArrows: React.FC<{
  cx?: number;
  cy?: number;
  r?: number;
  color?: string;
  strokeWidth?: number;
}> = ({ cx = 100, cy = 100, r = 40, color = '#FFFFFF', strokeWidth = 8 }) => {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const x1 = r * Math.cos(rad(-104));
  const y1 = r * Math.sin(rad(-104));
  const x2 = r * Math.cos(rad(-24));
  const y2 = r * Math.sin(rad(-24));

  // Arrowhead tip further clockwise at -6 deg; wings back at -30 deg
  const tipX = r * Math.cos(rad(-5));
  const tipY = r * Math.sin(rad(-5));
  const outerWingX = (r + strokeWidth * 1.15) * Math.cos(rad(-30));
  const outerWingY = (r + strokeWidth * 1.15) * Math.sin(rad(-30));
  const innerWingX = (r - strokeWidth * 1.15) * Math.cos(rad(-30));
  const innerWingY = (r - strokeWidth * 1.15) * Math.sin(rad(-30));

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {[0, 120, 240].map((rot) => (
        <g key={rot} transform={`rotate(${rot})`}>
          <path
            d={`M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <polygon
            points={`${tipX.toFixed(2)},${tipY.toFixed(2)} ${outerWingX.toFixed(2)},${outerWingY.toFixed(2)} ${innerWingX.toFixed(2)},${innerWingY.toFixed(2)}`}
            fill={color}
          />
        </g>
      ))}
    </g>
  );
};

export interface TopDownCarProps {
  x: number;
  y: number;
  /** 0 = facing UP (-y), 90 = facing RIGHT (+x), 180 = facing DOWN (+y), -90 = facing LEFT (-x) */
  angle?: number;
  color?: string;
  scale?: number;
  blinkLeft?: boolean;
  blinkRight?: boolean;
  braking?: boolean;
  headlightBeams?: boolean;
}

/**
 * Crisp top-down car silhouette showing unmistakable driving direction:
 * - Warm yellow/white headlights + hood at front (y = -20)
 * - Dark windshield toward front, smaller rear window toward back
 * - Glowing red tail/brake lights at rear (y = +20)
 */
export const TopDownCar: React.FC<TopDownCarProps> = ({
  x,
  y,
  angle = 0,
  color = '#3B82F6',
  scale = 1,
  blinkLeft = false,
  blinkRight = false,
  braking = false,
  headlightBeams = true,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
    {/* Subtle forward headlight cones */}
    {headlightBeams && (
      <g opacity="0.28">
        <polygon points="-8,-20 -14,-34 -3,-34" fill="#FEF08A" />
        <polygon points="8,-20 3,-34 14,-34" fill="#FEF08A" />
      </g>
    )}
    {/* Drop shadow */}
    <rect x="-12" y="-19" width="24" height="40" rx="6" fill="#0F172A" opacity="0.35" />
    {/* Side mirrors */}
    <rect x="-15" y="-9" width="3.5" height="5" rx="1.5" fill={color} stroke="#0F172A" strokeWidth="0.8" />
    <rect x="11.5" y="-9" width="3.5" height="5" rx="1.5" fill={color} stroke="#0F172A" strokeWidth="0.8" />
    {/* Car body */}
    <rect x="-12" y="-20" width="24" height="40" rx="6" fill={color} stroke="#FFFFFF" strokeWidth="1.4" />
    {/* Front windshield (larger, closer to front) */}
    <polygon points="-9.5,-11 9.5,-11 8,-4 -8,-4" fill="#0F172A" opacity="0.85" />
    {/* Roof */}
    <rect x="-8" y="-3.5" width="16" height="11.5" rx="2" fill="#FFFFFF" opacity="0.18" />
    {/* Rear windshield */}
    <polygon points="-8,9 8,9 9,14 -9,14" fill="#0F172A" opacity="0.8" />
    {/* Front headlights (white/yellow) */}
    <rect x="-10" y="-20.5" width="5.5" height="2.8" rx="1.2" fill="#FEF08A" />
    <rect x="4.5" y="-20.5" width="5.5" height="2.8" rx="1.2" fill="#FEF08A" />
    {/* Rear brake/tail lights (red) */}
    <rect
      x="-10"
      y="18"
      width="6"
      height="2.8"
      rx="1"
      fill={braking ? '#FF2E2E' : '#DC2626'}
      stroke={braking ? '#FCA5A5' : 'none'}
      strokeWidth={braking ? '1' : '0'}
    />
    <rect
      x="4"
      y="18"
      width="6"
      height="2.8"
      rx="1"
      fill={braking ? '#FF2E2E' : '#DC2626'}
      stroke={braking ? '#FCA5A5' : 'none'}
      strokeWidth={braking ? '1' : '0'}
    />
    {/* Optional amber turn signals */}
    {blinkLeft && (
      <g>
        <circle cx="-11" cy="-18" r="2.8" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="0.8" />
        <circle cx="-11" cy="17" r="2.5" fill="#FBBF24" />
        <circle cx="-11" cy="-18" r="5.5" fill="none" stroke="#FBBF24" strokeWidth="1.2" opacity="0.75" />
      </g>
    )}
    {blinkRight && (
      <g>
        <circle cx="11" cy="-18" r="2.8" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="0.8" />
        <circle cx="11" cy="17" r="2.5" fill="#FBBF24" />
        <circle cx="11" cy="-18" r="5.5" fill="none" stroke="#FBBF24" strokeWidth="1.2" opacity="0.75" />
      </g>
    )}
  </g>
);

export const CalloutBadge: React.FC<{
  x: number;
  y: number;
  text: string;
  bg?: string;
  fg?: string;
}> = ({ x, y, text, bg = '#0F172A', fg = '#FFFFFF' }) => {
  const width = Math.max(44, text.length * 7.4 + 14);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={-width / 2}
        y="-10"
        width={width}
        height="20"
        rx="6"
        fill={bg}
        stroke="#FFFFFF"
        strokeWidth="1.4"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill={fg}
        fontSize="11"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        {text}
      </text>
    </g>
  );
};

export const RoadLaneArrow: React.FC<{
  x: number;
  y: number;
  angle?: number;
  type?: 'straight' | 'left' | 'right';
  color?: string;
  opacity?: number;
}> = ({ x, y, angle = 0, type = 'straight', color = '#E2E8F0', opacity = 0.78 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${angle})`} opacity={opacity}>
    {type === 'straight' && (
      <g>
        <line x1="0" y1="14" x2="0" y2="-8" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="0,-17 -6,-6 6,-6" fill={color} />
      </g>
    )}
    {type === 'left' && (
      <g>
        <path
          d="M 4 14 L 4 0 Q 4 -8 -4 -8 L -8 -8"
          fill="none"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <polygon points="-16,-8 -6,-13 -6,-3" fill={color} />
      </g>
    )}
    {type === 'right' && (
      <g>
        <path
          d="M -4 14 L -4 0 Q -4 -8 4 -8 L 8 -8"
          fill="none"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <polygon points="16,-8 6,-13 6,-3" fill={color} />
      </g>
    )}
  </g>
);
