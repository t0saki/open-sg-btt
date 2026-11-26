import React from 'react';
import {
  CalloutBadge,
  RoadLaneArrow,
  SG_ASPHALT,
  SG_RED,
  TopDownCar,
} from './primitives';
import { renderYellowBoxGrid } from './RoadMarkingsSvg';

export function renderTrafficScenarioSvg(visualId: string): React.ReactNode | null {
  switch (visualId) {
    case 'scenario-roundabout-clockwise':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* 4 approach arms */}
          <rect x="122" y="0" width="76" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="72" width="320" height="76" fill={SG_ASPHALT} />
          {/* Roundabout circulatory roadway */}
          <circle cx="160" cy="110" r="72" fill={SG_ASPHALT} stroke="#CBD5E1" strokeWidth="3" />
          {/* Outer dashed circulatory lane guide */}
          <circle
            cx="160"
            cy="110"
            r="50"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="10 8"
            opacity="0.55"
          />
          {/* Central green island */}
          <circle cx="160" cy="110" r="27" fill="#15803D" stroke="#FACC15" strokeWidth="3.5" />
          <circle cx="160" cy="110" r="22" fill="#16A34A" />
          {/* Splitter islands */}
          <rect x="157" y="0" width="6" height="36" rx="3" fill="#CBD5E1" />
          <rect x="157" y="184" width="6" height="36" rx="3" fill="#CBD5E1" />
          <rect x="0" y="107" width="86" height="6" rx="3" fill="#CBD5E1" />
          <rect x="234" y="107" width="86" height="6" rx="3" fill="#CBD5E1" />
          {/* Give Way dashed line on South approach LEFT lane */}
          <line
            x1="124"
            y1="174"
            x2="156"
            y2="174"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          {/* CLOCKWISE white arrows around central island: 12->Right, 3->Down, 6->Left, 9->Up */}
          <RoadLaneArrow x={160} y={64} angle={90} color="#FDE047" opacity={0.95} />
          <RoadLaneArrow x={206} y={110} angle={180} color="#FDE047" opacity={0.95} />
          <RoadLaneArrow x={114} y={110} angle={0} color="#FDE047" opacity={0.95} />

          {/* Car B priority clockwise trajectory across 6 o'clock */}
          <path
            d="M 198 140 A 48 48 0 0 1 118 134"
            fill="none"
            stroke="#34D399"
            strokeWidth="4"
            strokeDasharray="6 4"
          />
          <polygon points="113,128 126,132 118,142" fill="#34D399" />

          {/* Car B inside roundabout approaching from Car A's RIGHT (moving clockwise down-left) */}
          <TopDownCar x={196} y={142} angle={-132} color="#10B981" scale={0.88} />
          <CalloutBadge x={262} y={154} text="Car B" bg="#065F46" />

          {/* Car A waiting at Give Way line in LEFT lane (x=140 < 160), signalling left to enter clockwise */}
          <TopDownCar x={140} y={194} angle={-8} color="#3B82F6" scale={0.88} braking blinkLeft />
          <CalloutBadge x={74} y={194} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-right-turn-giveway':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="108" y="0" width="104" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="58" width="320" height="104" fill={SG_ASPHALT} />
          {/* Centre lines */}
          <line x1="160" y1="0" x2="160" y2="56" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="160" y1="164" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="0" y1="110" x2="106" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="214" y1="110" x2="320" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          {/* Stop lines */}
          <line x1="108" y1="164" x2="160" y2="164" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="160" y1="56" x2="212" y2="56" stroke="#FFFFFF" strokeWidth="5" />
          {/* Traffic signal showing circular GREEN */}
          <rect x="74" y="168" width="22" height="44" rx="6" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="85" cy="178" r="4.5" fill="#450A0A" />
          <circle cx="85" cy="190" r="4.5" fill="#451A03" />
          <circle cx="85" cy="202" r="5.5" fill="#22C55E" />

          {/* Car B priority straight path (oncoming in right lane x=186 going DOWN) */}
          <line x1="186" y1="68" x2="186" y2="176" stroke="#34D399" strokeWidth="4.5" />
          <polygon points="186,188 178,173 194,173" fill="#34D399" />
          <TopDownCar x={186} y={42} angle={180} color="#10B981" scale={0.9} />
          <CalloutBadge x={252} y={34} text="Car B" bg="#065F46" />

          {/* Car A waiting to turn RIGHT across oncoming lane into Eastbound top lane (y=84) */}
          <path
            d="M 134 128 Q 140 84 242 84"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="4"
            strokeDasharray="7 5"
          />
          <polygon points="254,84 239,77 239,91" fill="#FBBF24" />
          <TopDownCar x={134} y={148} angle={14} color="#3B82F6" scale={0.9} braking blinkRight />
          <CalloutBadge x={58} y={142} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-red-light-no-left-turn':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="108" y="0" width="104" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="58" width="320" height="104" fill={SG_ASPHALT} />
          <line x1="160" y1="0" x2="160" y2="56" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="160" y1="164" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="0" y1="110" x2="106" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="214" y1="110" x2="320" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="108" y1="164" x2="160" y2="164" stroke="#FFFFFF" strokeWidth="6" />

          {/* RED Traffic Light */}
          <rect x="76" y="162" width="24" height="48" rx="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="88" cy="174" r="6" fill="#EF4444" />
          <circle cx="88" cy="174" r="10" fill="#EF4444" opacity="0.32" />
          <circle cx="88" cy="187" r="4.5" fill="#451A03" />
          <circle cx="88" cy="199" r="4.5" fill="#064E3B" />

          {/* Cross-traffic Car B moving Westbound on green */}
          <line x1="214" y1="136" x2="46" y2="136" stroke="#34D399" strokeWidth="4" />
          <polygon points="34,136 48,129 48,143" fill="#34D399" />
          <TopDownCar x={238} y={136} angle={-90} color="#10B981" scale={0.9} />
          <CalloutBadge x={264} y={184} text="Car B" bg="#065F46" />

          {/* Prohibited left-turn arrow on red */}
          <path
            d="M 134 166 Q 130 136 86 136"
            fill="none"
            stroke="#F87171"
            strokeWidth="4"
            strokeDasharray="6 4"
          />
          <circle cx="110" cy="146" r="12" fill={SG_RED} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M 104 140 L 116 152 M 116 140 L 104 152" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

          {/* Car A stopped behind stop line in LEFT lane */}
          <TopDownCar x={134} y={190} angle={0} color="#3B82F6" scale={0.9} braking blinkLeft />
          <CalloutBadge x={44} y={192} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-slip-road-filter-left':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Main crossroads + dedicated curved left slip road */}
          <rect x="122" y="0" width="96" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="58" width="320" height="104" fill={SG_ASPHALT} />
          <path d="M 60 160 Q 112 160 122 220 L 68 220 Q 56 176 20 162 Z" fill={SG_ASPHALT} />
          {/* Raised physical triangular traffic island separating slip road from signal! */}
          <polygon
            points="92,162 122,162 122,196"
            fill="#CBD5E1"
            stroke="#FACC15"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Main RED signal (applies to straight lane, NOT slip road) */}
          <line x1="122" y1="164" x2="170" y2="164" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="114" cy="170" r="5" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />

          {/* Give Way dashed line across slip road exit + Give Way triangle */}
          <line
            x1="56"
            y1="160"
            x2="90"
            y2="164"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <polygon points="48,176 62,176 55,188" fill="#FFFFFF" stroke={SG_RED} strokeWidth="2.2" />

          {/* Car B approaching from Car A's RIGHT along Westbound lane (y=136) */}
          <line x1="200" y1="136" x2="36" y2="136" stroke="#34D399" strokeWidth="4" />
          <polygon points="24,136 38,129 38,143" fill="#34D399" />
          <TopDownCar x={224} y={136} angle={-90} color="#10B981" scale={0.88} />
          <CalloutBadge x={262} y={182} text="Car B" bg="#065F46" />

          {/* Car A filtering left via slip road & giving way to Car B */}
          <path
            d="M 80 176 Q 62 146 32 144"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <TopDownCar x={86} y={188} angle={-28} color="#3B82F6" scale={0.88} braking blinkLeft />
          <CalloutBadge x={36} y={204} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-uncontrolled-t-junction':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Horizontal continuing main road + vertical terminating minor road (NO lights/signs) */}
          <rect x="0" y="38" width="320" height="88" fill={SG_ASPHALT} />
          <rect x="116" y="122" width="88" height="98" fill={SG_ASPHALT} />
          <line x1="0" y1="82" x2="320" y2="82" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          <line x1="160" y1="132" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="14 12" />

          {/* Car B on through main road (Westbound bottom lane y=104) has right-of-way */}
          <line x1="210" y1="104" x2="54" y2="104" stroke="#34D399" strokeWidth="4.5" />
          <polygon points="40,104 56,97 56,111" fill="#34D399" />
          <TopDownCar x={236} y={104} angle={-90} color="#10B981" scale={0.9} />
          <CalloutBadge x={262} y={22} text="Car B" bg="#065F46" />
          <RoadLaneArrow x={66} y={60} angle={90} />

          {/* Car A on terminating minor road (LEFT lane x=138) must give way */}
          <TopDownCar x={138} y={174} angle={0} color="#3B82F6" scale={0.9} braking />
          <CalloutBadge x={66} y={176} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-uncontrolled-crossroads':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Equal-width uncontrolled 4-way crossroads (no lights, no stop/give-way lines) */}
          <rect x="116" y="0" width="88" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="66" width="320" height="88" fill={SG_ASPHALT} />
          <line x1="160" y1="0" x2="160" y2="62" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="160" y1="158" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="0" y1="110" x2="112" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />
          <line x1="208" y1="110" x2="320" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="12 10" />

          {/* Car B approaching from Car A's RIGHT (Westbound in y=132 lane) has priority */}
          <line x1="214" y1="132" x2="62" y2="132" stroke="#34D399" strokeWidth="4.5" />
          <polygon points="48,132 64,125 64,139" fill="#34D399" />
          <TopDownCar x={240} y={132} angle={-90} color="#10B981" scale={0.9} />
          <CalloutBadge x={264} y={178} text="Car B" bg="#065F46" />

          {/* Car A approaching from South in LEFT lane (x=138) yields to Car B on its RIGHT */}
          <TopDownCar x={138} y={182} angle={0} color="#3B82F6" scale={0.9} braking />
          <CalloutBadge x={66} y={184} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-yellow-box-right-turn':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="108" y="0" width="104" height="220" fill={SG_ASPHALT} />
          <rect x="0" y="58" width="320" height="104" fill={SG_ASPHALT} />
          <line x1="160" y1="0" x2="160" y2="56" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="160" y1="164" x2="160" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="0" y1="110" x2="106" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />
          <line x1="214" y1="110" x2="320" y2="110" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="10 8" />

          {/* Green signal + clear Eastbound exit highlight */}
          <rect x="214" y="60" width="104" height="48" fill="#22C55E" opacity="0.18" />
          <text
            x="266"
            y="88"
            textAnchor="middle"
            fill="#86EFAC"
            fontSize="11"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            EXIT CLEAR
          </text>
          {renderYellowBoxGrid(110, 60, 100, 18)}

          {/* Oncoming Car B going straight Southbound (x=186) */}
          <line x1="186" y1="64" x2="186" y2="180" stroke="#34D399" strokeWidth="4" />
          <polygon points="186,192 179,178 193,178" fill="#34D399" />
          <TopDownCar x={186} y={38} angle={180} color="#10B981" scale={0.88} />
          <CalloutBadge x={252} y={30} text="Car B" bg="#065F46" />

          {/* Car A legally waiting INSIDE Yellow Box to turn RIGHT once Car B passes */}
          <path
            d="M 142 108 Q 162 84 228 84"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="4"
            strokeDasharray="6 4"
          />
          <polygon points="240,84 226,77 226,91" fill="#60A5FA" />
          <TopDownCar x={140} y={120} angle={24} color="#3B82F6" scale={0.88} braking blinkRight />
          <CalloutBadge x={54} y={134} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-2-second-following':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Left kerb + two forward lanes + right central median */}
          <rect x="64" y="0" width="12" height="220" fill="#CBD5E1" />
          <rect x="76" y="0" width="152" height="220" fill={SG_ASPHALT} />
          <rect x="228" y="0" width="14" height="220" fill="#94A3B8" />
          <line
            x1="152"
            y1="0"
            x2="152"
            y2="220"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeDasharray="18 14"
          />
          {/* Fixed roadside landmark (tree / post) on left verge */}
          <circle cx="36" cy="68" r="16" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <circle cx="36" cy="68" r="4" fill="#FEF08A" />
          <line x1="54" y1="68" x2="150" y2="68" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="5 4" />

          {/* Lead Car B passing fixed landmark */}
          <TopDownCar x={114} y={44} angle={0} color="#10B981" scale={0.92} />
          <CalloutBadge x={276} y={44} text="Car B" bg="#065F46" />

          {/* 2-Second / 4-Second gap indicator */}
          <line x1="168" y1="68" x2="168" y2="156" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="168,68 163,78 173,78" fill="#38BDF8" />
          <polygon points="168,156 163,146 173,146" fill="#38BDF8" />
          <rect x="178" y="96" width="132" height="34" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <text
            x="244"
            y="111"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ≥ 2 sec (Dry)
          </text>
          <text
            x="244"
            y="125"
            textAnchor="middle"
            fill="#FDE047"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ≥ 4 sec (Wet)
          </text>

          {/* Following Car A */}
          <TopDownCar x={114} y={178} angle={0} color="#3B82F6" scale={0.92} />
          <CalloutBadge x={276} y={178} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-expressway-acceleration-lane':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          {/* Left slip road & acceleration lane joining 3-lane LHT expressway flowing UP */}
          <polygon points="24,220 68,128 68,28 118,12 118,220" fill={SG_ASPHALT} />
          <rect x="116" y="0" width="168" height="220" fill={SG_ASPHALT} />
          {/* Right central median barrier */}
          <rect x="284" y="0" width="12" height="220" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          {/* Expressway lane lines */}
          <line x1="172" y1="0" x2="172" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          <line x1="228" y1="0" x2="228" y2="220" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          {/* Acceleration lane broken merge line + physical/chevron gore below */}
          <line x1="116" y1="24" x2="116" y2="142" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="10 8" />
          <polygon points="82,220 116,144 116,220" fill="#1E293B" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="94" y1="204" x2="114" y2="192" stroke="#FFFFFF" strokeWidth="3.5" />
          <line x1="102" y1="184" x2="114" y2="176" stroke="#FFFFFF" strokeWidth="3.5" />

          <RoadLaneArrow x={200} y={54} angle={0} />
          <RoadLaneArrow x={256} y={54} angle={0} />

          {/* Car B on Expressway Lane 3 (left lane of main expressway) */}
          <line x1="144" y1="120" x2="144" y2="28" stroke="#34D399" strokeWidth="4" />
          <polygon points="144,16 137,30 151,30" fill="#34D399" />
          <TopDownCar x={144} y={146} angle={0} color="#10B981" scale={0.88} />
          <CalloutBadge x={218} y={154} text="Car B" bg="#065F46" />

          {/* Car A accelerating in left Acceleration Lane & signalling RIGHT to merge */}
          <path
            d="M 92 110 Q 100 66 136 52"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <TopDownCar x={90} y={132} angle={12} color="#3B82F6" scale={0.88} blinkRight />
          <CalloutBadge x={38} y={84} text="Car A" bg="#1E40AF" />
        </g>
      );

    case 'scenario-zebra-belisha-beacon':
      return (
        <g>
          <rect x="0" y="0" width="320" height="220" fill="#15803D" />
          <rect x="70" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="240" y="0" width="10" height="220" fill="#CBD5E1" />
          <rect x="80" y="0" width="160" height="220" fill={SG_ASPHALT} />
          {/* Zebra stripes */}
          {[88, 110, 132, 154, 176, 198, 218].map((zx) => (
            <rect key={zx} x={zx} y="56" width="12" height="28" fill="#FFFFFF" />
          ))}
          {/* Flashing yellow Belisha beacons on striped posts */}
          <rect x="58" y="68" width="5" height="26" fill="#111827" />
          <circle cx="60" cy="64" r="14" fill="#FDE047" opacity="0.35" />
          <circle cx="60" cy="64" r="8" fill="#FACC15" stroke="#111827" strokeWidth="1.5" />
          <rect x="257" y="68" width="5" height="26" fill="#111827" />
          <circle cx="260" cy="64" r="14" fill="#FDE047" opacity="0.35" />
          <circle cx="260" cy="64" r="8" fill="#FACC15" stroke="#111827" strokeWidth="1.5" />

          {/* Pedestrian crossing */}
          <circle cx="136" cy="66" r="5.5" fill="#FDE047" stroke="#111827" strokeWidth="1.5" />
          <path d="M 136 72 L 130 81 M 136 72 L 143 81" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />

          {/* White Zig-Zag approach lines */}
          <line x1="84" y1="94" x2="156" y2="94" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="7 5" />
          <polyline
            points="86,100 96,118 86,136 96,154 86,172 96,190 86,210"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <polyline
            points="155,100 165,118 155,136 165,154 155,172 165,190 155,210"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
          />

          {/* Car A stopped safely behind Give Way line for pedestrian */}
          <TopDownCar x={122} y={130} angle={0} color="#3B82F6" scale={0.86} braking />
          <CalloutBadge x={36} y={128} text="Car A" bg="#1E40AF" />

          {/* Car B behind — illegal overtake in zig-zag zone crossed out */}
          <path
            d="M 134 186 Q 178 164 176 118"
            fill="none"
            stroke="#F87171"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <circle cx="174" cy="148" r="10" fill={SG_RED} stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M 169 143 L 179 153 M 179 143 L 169 153" stroke="#FFFFFF" strokeWidth="2.5" />
          <TopDownCar x={122} y={190} angle={0} color="#F59E0B" scale={0.86} braking />
          <CalloutBadge x={36} y={190} text="Car B" bg="#92400E" />
        </g>
      );

    default:
      return null;
  }
}
