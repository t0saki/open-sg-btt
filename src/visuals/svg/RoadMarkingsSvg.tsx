import React from 'react';
import { RoadLaneArrow, SG_ASPHALT, SG_RED, TopDownCar } from './primitives';

/**
 * Pure-math diagonal grid lines clipped inside a rectangle [x0, x1] x [y0, y1]
 * so multiple SVGs on the same page never share duplicate <clipPath id> attributes!
 */
function renderYellowBoxGrid(x0: number, y0: number, size: number, step = 18): React.ReactNode {
  const lines: React.ReactNode[] = [];
  // Slope +1: x - y = c, for c in [-size + step .. size - step]
  for (let d = -size + step; d < size; d += step) {
    const sx = d >= 0 ? x0 + d : x0;
    const sy = d >= 0 ? y0 : y0 - d;
    const ex = d >= 0 ? x0 + size : x0 + size + d;
    const ey = d >= 0 ? y0 + size - d : y0 + size;
    lines.push(
      <line key={`p-${d}`} x1={sx} y1={sy} x2={ex} y2={ey} stroke="#FACC15" strokeWidth="3" />
    );
  }
  // Slope -1: (x - x0) + (y - y0) = s, for s in [step .. 2*size - step]
  for (let s = step; s < 2 * size; s += step) {
    const sx = s <= size ? x0 : x0 + (s - size);
    const sy = s <= size ? y0 + s : y0 + size;
    const ex = s <= size ? x0 + s : x0 + size;
    const ey = s <= size ? y0 : y0 + (s - size);
    lines.push(
      <line key={`n-${s}`} x1={sx} y1={sy} x2={ex} y2={ey} stroke="#FACC15" strokeWidth="3" />
    );
  }
  return (
    <g>
      <rect
        x={x0}
        y={y0}
        width={size}
        height={size}
        fill="none"
        stroke="#FACC15"
        strokeWidth="3.5"
      />
      {lines}
    </g>
  );
}

export { renderYellowBoxGrid };

export function renderRoadMarkingSvg(visualId: string): React.ReactNode | null {
  switch (visualId) {
    case 'marking-single-yellow-line':
      return (
        <g>
          {/* Left grass & pavement kerb */}
          <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="0" width="42" height="220" fill="#15803D" />
          <rect x="42" y="0" width="16" height="220" fill="#CBD5E1" />
          {/* Single continuous yellow line near left kerb */}
          <line x1="68" y1="0" x2="68" y2="220" stroke="#FACC15" strokeWidth="5.5" />
          {/* Broken white centre line: LHT forward on LEFT, oncoming on RIGHT */}
          <line
            x1="190"
            y1="0"
            x2="190"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeDasharray="20 16"
          />
          <RoadLaneArrow x={128} y={56} angle={0} />
          <TopDownCar x={128} y={148} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={254} y={110} angle={180} />
        </g>
      );

    case 'marking-double-yellow-line':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="0" width="42" height="220" fill="#15803D" />
          <rect x="42" y="0" width="16" height="220" fill="#CBD5E1" />
          {/* Double continuous yellow lines along left kerb */}
          <line x1="66" y1="0" x2="66" y2="220" stroke="#FACC15" strokeWidth="4.2" />
          <line x1="74" y1="0" x2="74" y2="220" stroke="#FACC15" strokeWidth="4.2" />
          <line
            x1="192"
            y1="0"
            x2="192"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeDasharray="20 16"
          />
          <RoadLaneArrow x={132} y={56} angle={0} />
          <TopDownCar x={132} y={148} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={256} y={110} angle={180} />
        </g>
      );

    case 'marking-single-zig-zag-yellow':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="0" width="42" height="220" fill="#15803D" />
          <rect x="42" y="0" width="16" height="220" fill="#CBD5E1" />
          {/* Single bold yellow zig-zag line along left kerb */}
          <polyline
            points="64,4 84,22 64,40 84,58 64,76 84,94 64,112 84,130 64,148 84,166 64,184 84,202 64,218"
            fill="none"
            stroke="#FACC15"
            strokeWidth="4.5"
            strokeLinejoin="miter"
          />
          <line
            x1="194"
            y1="0"
            x2="194"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeDasharray="20 16"
          />
          <RoadLaneArrow x={138} y={56} angle={0} />
          <TopDownCar x={138} y={148} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={256} y={110} angle={180} />
        </g>
      );

    case 'marking-white-zig-zag-crossing':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="52" y="0" width="12" height="220" fill="#CBD5E1" />
          <rect x="256" y="0" width="12" height="220" fill="#CBD5E1" />
          <rect x="64" y="0" width="192" height="220" fill={SG_ASPHALT} />
          {/* Zebra stripes near top */}
          {[72, 96, 120, 144, 168, 192, 216, 238].map((zx) => (
            <rect key={zx} x={zx} y="24" width="12" height="28" fill="#FFFFFF" />
          ))}
          {/* Flashing yellow Belisha beacons on left & right kerbs */}
          <circle cx="48" cy="38" r="11" fill="#FDE047" opacity="0.35" />
          <circle cx="48" cy="38" r="7" fill="#FACC15" stroke="#111827" strokeWidth="1.5" />
          <circle cx="272" cy="38" r="11" fill="#FDE047" opacity="0.35" />
          <circle cx="272" cy="38" r="7" fill="#FACC15" stroke="#111827" strokeWidth="1.5" />
          {/* Give-way dashed line on left lane */}
          <line
            x1="68"
            y1="62"
            x2="156"
            y2="62"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="8 6"
          />
          {/* White zig-zag lines along left, centre, and right */}
          <polyline
            points="70,68 82,84 70,100 82,116 70,132 82,148 70,164 82,180 70,196 82,214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <polyline
            points="154,68 166,84 154,100 166,116 154,132 166,148 154,164 166,180 154,196 166,214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <polyline
            points="248,68 236,84 248,100 236,116 248,132 236,148 248,164 236,180 248,196 236,214"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <RoadLaneArrow x={114} y={108} angle={0} />
          <TopDownCar x={114} y={172} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={204} y={140} angle={180} />
        </g>
      );

    case 'marking-yellow-box-junction':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#1E293B" />
          {/* Grass corners */}
          <rect x="0" y="0" width="104" height="54" fill="#15803D" stroke="#CBD5E1" strokeWidth="6" />
          <rect x="216" y="0" width="104" height="54" fill="#15803D" stroke="#CBD5E1" strokeWidth="6" />
          <rect x="0" y="166" width="104" height="54" fill="#15803D" stroke="#CBD5E1" strokeWidth="6" />
          <rect x="216" y="166" width="104" height="54" fill="#15803D" stroke="#CBD5E1" strokeWidth="6" />
          {/* Asphalt roads */}
          <rect x="108" y="0" width="104" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="58" width="320" height="104" fill={SG_ASPHALT} />
          {/* Centre lines */}
          <line x1="160" y1="0" x2="160" y2="54" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="160" y1="166" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="0" y1="110" x2="104" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="216" y1="110" x2="320" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          {/* Stop lines on LHT approach halves */}
          <line x1="108" y1="164" x2="160" y2="164" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="160" y1="56" x2="212" y2="56" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="106" y1="58" x2="106" y2="110" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="214" y1="110" x2="214" y2="162" stroke="#FFFFFF" strokeWidth="5" />
          {/* Yellow Box Lattice */}
          {renderYellowBoxGrid(110, 60, 100, 18)}
          {/* LHT Arrows: Left halves forward! */}
          <RoadLaneArrow x={134} y={194} angle={0} />
          <RoadLaneArrow x={186} y={26} angle={180} />
          <RoadLaneArrow x={52} y={84} angle={90} />
          <RoadLaneArrow x={268} y={136} angle={-90} />
        </g>
      );

    case 'marking-bus-lane-normal':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="0" width="38" height="220" fill="#15803D" />
          <rect x="38" y="0" width="12" height="220" fill="#CBD5E1" />
          {/* Subtle bus lane tint + solid yellow line on extreme LEFT lane */}
          <rect x="50" y="0" width="88" height="220" fill="#475569" opacity="0.45" />
          <line x1="138" y1="0" x2="138" y2="220" stroke="#FACC15" strokeWidth="6.5" />
          {/* Other forward lanes separated by broken white line */}
          <line
            x1="226"
            y1="0"
            x2="226"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          <text
            x="94"
            y="162"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="16"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            BUS
          </text>
          <text
            x="94"
            y="182"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="16"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            LANE
          </text>
          {/* Public bus in left bus lane */}
          <rect x="74" y="42" width="40" height="76" rx="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="78" y="48" width="32" height="12" rx="2" fill="#0F172A" />
          <rect x="78" y="114" width="10" height="3" fill="#EF4444" />
          <rect x="100" y="114" width="10" height="3" fill="#EF4444" />
          {/* Regular lanes */}
          <RoadLaneArrow x={182} y={56} angle={0} />
          <TopDownCar x={182} y={142} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={270} y={110} angle={0} />
        </g>
      );

    case 'marking-bus-lane-fullday':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="0" width="38" height="220" fill="#15803D" />
          <rect x="38" y="0" width="12" height="220" fill="#CBD5E1" />
          <rect x="50" y="0" width="86" height="220" fill="#7F1D1D" opacity="0.24" />
          {/* Iconic Singapore Full-Day Bus Lane: Solid RED + Solid YELLOW parallel lines! */}
          <line x1="133" y1="0" x2="133" y2="220" stroke={SG_RED} strokeWidth="6" />
          <line x1="142" y1="0" x2="142" y2="220" stroke="#FACC15" strokeWidth="6" />
          <line
            x1="228"
            y1="0"
            x2="228"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          <text
            x="92"
            y="162"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            BUS
          </text>
          <text
            x="92"
            y="182"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            LANE
          </text>
          <rect x="72" y="42" width="40" height="76" rx="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="76" y="48" width="32" height="12" rx="2" fill="#0F172A" />
          <RoadLaneArrow x={185} y={56} angle={0} />
          <TopDownCar x={185} y={142} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={272} y={110} angle={0} />
        </g>
      );

    case 'marking-double-continuous-white':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="46" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="264" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="56" y="0" width="208" height="220" fill={SG_ASPHALT} />
          {/* Parallel Double Continuous White Centre Lines */}
          <line x1="156" y1="0" x2="156" y2="220" stroke="#FFFFFF" strokeWidth="4.2" />
          <line x1="164" y1="0" x2="164" y2="220" stroke="#FFFFFF" strokeWidth="4.2" />
          {/* LHT: Forward on LEFT, Oncoming on RIGHT */}
          <RoadLaneArrow x={106} y={52} angle={0} />
          <TopDownCar x={106} y={148} angle={0} color="#3B82F6" />
          <TopDownCar x={214} y={76} angle={180} color="#10B981" />
          <RoadLaneArrow x={214} y={168} angle={180} />
        </g>
      );

    case 'marking-broken-white-centre':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="46" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="264" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="56" y="0" width="208" height="220" fill={SG_ASPHALT} />
          {/* Broken white centre line */}
          <line
            x1="160"
            y1="0"
            x2="160"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeDasharray="22 16"
          />
          <RoadLaneArrow x={106} y={52} angle={0} />
          <TopDownCar x={106} y={148} angle={0} color="#3B82F6" />
          <TopDownCar x={214} y={76} angle={180} color="#10B981" />
          <RoadLaneArrow x={214} y={168} angle={180} />
        </g>
      );

    case 'marking-chevron-diverge':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Main expressway + left exit slip road */}
          <polygon points="96,220 28,0 132,0 162,140 162,220" fill={SG_ASPHALT} />
          <rect x="148" y="0" width="138" height="220" fill={SG_ASPHALT} />
          {/* Grass gore above chevrons */}
          <polygon points="104,0 148,0 138,56" fill="#15803D" />
          {/* Chevron V-shaped gore zone bounded by solid white lines */}
          <polygon
            points="108,0 148,0 148,144"
            fill={SG_ASPHALT}
          />
          <polyline
            points="106,0 148,144 148,0"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* White V chevrons inside gore */}
          {[28, 52, 76, 100, 122].map((cy, idx) => {
            const halfW = (144 - cy) * 0.24;
            const cx = 148 - halfW;
            return (
              <polyline
                key={cy}
                points={`${cx - halfW * 0.85},${cy - 8} ${cx + 2},${cy + 8} ${146},${cy - (idx % 2 === 0 ? 8 : 6)}`}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinejoin="miter"
              />
            );
          })}
          {/* Main expressway broken lane line */}
          <line
            x1="216"
            y1="0"
            x2="216"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          <RoadLaneArrow x={76} y={62} angle={-18} />
          <RoadLaneArrow x={182} y={56} angle={0} />
          <TopDownCar x={182} y={156} angle={0} color="#3B82F6" />
          <RoadLaneArrow x={250} y={110} angle={0} />
        </g>
      );

    case 'marking-give-way-triangles':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Horizontal major road + vertical minor road */}
          <rect x="0" y="16" width="320" height="82" fill={SG_ASPHALT} />
          <rect x="92" y="94" width="136" height="126" fill={SG_ASPHALT} />
          {/* Major road centre line (LHT: Eastbound top, Westbound bottom) */}
          <line
            x1="0"
            y1="57"
            x2="320"
            y2="57"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          <RoadLaneArrow x={58} y={37} angle={90} />
          <RoadLaneArrow x={262} y={77} angle={-90} />
          {/* Minor road centre line */}
          <line x1="160" y1="100" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3.5" />
          {/* Double broken white Give Way line across LEFT lane */}
          <line
            x1="95"
            y1="100"
            x2="157"
            y2="100"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="8 5"
          />
          <line
            x1="95"
            y1="107"
            x2="157"
            y2="107"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="8 5"
          />
          {/* Painted hollow white Give Way inverted triangle on left lane */}
          <polygon
            points="111,126 141,126 126,162"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinejoin="miter"
          />
          <RoadLaneArrow x={126} y={196} angle={0} />
          <RoadLaneArrow x={194} y={156} angle={180} />
        </g>
      );

    case 'marking-stop-line':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="0" y="16" width="320" height="82" fill={SG_ASPHALT} />
          <rect x="92" y="94" width="136" height="126" fill={SG_ASPHALT} />
          <line
            x1="0"
            y1="57"
            x2="320"
            y2="57"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          <RoadLaneArrow x={58} y={37} angle={90} />
          <RoadLaneArrow x={262} y={77} angle={-90} />
          {/* Minor road centre double/solid white line */}
          <line x1="160" y1="100" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="4" />
          {/* Solid thick white Stop Line across LEFT lane */}
          <line x1="92" y1="102" x2="160" y2="102" stroke="#FFFFFF" strokeWidth="7.5" />
          {/* Painted STOP pavement stencil */}
          <text
            x="126"
            y="136"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="900"
            letterSpacing="1"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            STOP
          </text>
          {/* Small roadside octagonal STOP sign on left kerb */}
          <polygon
            points="63,98 73,98 80,105 80,115 73,122 63,122 56,115 56,105"
            fill={SG_RED}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <TopDownCar x={126} y={176} angle={0} color="#3B82F6" braking />
          <RoadLaneArrow x={194} y={156} angle={180} />
        </g>
      );

    default:
      return null;
  }
}
