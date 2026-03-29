import { AvatarConfig } from '@/types/avatar'

interface GiraffeAvatarProps extends Partial<AvatarConfig> {
  size?: number
}

function darkenColor(hex: string, amount: number = 20): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, (num >> 16) - amount)
  const g = Math.max(0, ((num >> 8) & 0xff) - amount)
  const b = Math.max(0, (num & 0xff) - amount)
  return `rgb(${r},${g},${b})`
}

function Eyes({ expression }: { expression: string }) {
  switch (expression) {
    case 'happy':
      return (
        <g>
          <path d="M73 100 Q80 93 87 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M113 100 Q120 93 127 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'focused':
      return (
        <g>
          <ellipse cx="80" cy="100" rx="9" ry="9" fill="#3d2b1a" />
          <circle cx="84" cy="97" r="3" fill="white" />
          <ellipse cx="120" cy="100" rx="9" ry="9" fill="#3d2b1a" />
          <circle cx="124" cy="97" r="3" fill="white" />
        </g>
      )
    case 'sleepy':
      return (
        <g>
          <path d="M72 100 Q80 100 88 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M72 98 Q80 103 88 98" fill="rgba(61,43,26,0.2)" />
          <path d="M112 100 Q120 100 128 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M112 98 Q120 103 128 98" fill="rgba(61,43,26,0.2)" />
        </g>
      )
    case 'excited':
      return (
        <g>
          <ellipse cx="80" cy="99" rx="11" ry="11" fill="#3d2b1a" />
          <circle cx="85" cy="94" r="4" fill="white" />
          <ellipse cx="120" cy="99" rx="11" ry="11" fill="#3d2b1a" />
          <circle cx="125" cy="94" r="4" fill="white" />
        </g>
      )
    case 'cozy':
    default:
      return (
        <g>
          <path d="M74 99 Q80 96 86 99" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M114 99 Q120 96 126 99" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )
  }
}

function Ossicones({ bodyColor, earVariant }: { bodyColor: string; earVariant: string }) {
  const tip = darkenColor(bodyColor, 30)
  switch (earVariant) {
    case 'folded':
      return (
        <g>
          <line x1="82" y1="52" x2="82" y2="36" stroke={tip} strokeWidth="5" strokeLinecap="round" />
          <circle cx="82" cy="34" r="6" fill={tip} />
          <line x1="118" y1="52" x2="118" y2="36" stroke={tip} strokeWidth="5" strokeLinecap="round" />
          <circle cx="118" cy="34" r="6" fill={tip} />
        </g>
      )
    case 'fluffy':
      return (
        <g>
          <line x1="82" y1="52" x2="80" y2="32" stroke={tip} strokeWidth="6" strokeLinecap="round" />
          <circle cx="80" cy="30" r="8" fill={tip} />
          <circle cx="74" cy="36" r="5" fill={tip} opacity="0.7" />
          <line x1="118" y1="52" x2="120" y2="32" stroke={tip} strokeWidth="6" strokeLinecap="round" />
          <circle cx="120" cy="30" r="8" fill={tip} />
          <circle cx="126" cy="36" r="5" fill={tip} opacity="0.7" />
        </g>
      )
    default:
      return (
        <g>
          <line x1="82" y1="52" x2="82" y2="33" stroke={bodyColor} strokeWidth="6" strokeLinecap="round" />
          <circle cx="82" cy="31" r="7" fill={tip} />
          <line x1="118" y1="52" x2="118" y2="33" stroke={bodyColor} strokeWidth="6" strokeLinecap="round" />
          <circle cx="118" cy="31" r="7" fill={tip} />
        </g>
      )
  }
}

function Spots({ color }: { color: string }) {
  const spotColor = darkenColor(color, 35)
  return (
    <g opacity="0.25">
      <ellipse cx="72" cy="88" rx="8" ry="6" fill={spotColor} />
      <ellipse cx="130" cy="92" rx="7" ry="5" fill={spotColor} />
      <ellipse cx="100" cy="78" rx="5" ry="4" fill={spotColor} />
      <ellipse cx="115" cy="75" rx="6" ry="4" fill={spotColor} />
      <ellipse cx="82" cy="75" rx="5" ry="4" fill={spotColor} />
    </g>
  )
}

function Accessory({ type }: { type: string }) {
  switch (type) {
    case 'bow':
      return (
        <g>
          <path d="M85 48 Q100 38 100 48 Q100 38 115 48 Q100 54 100 48 Q100 54 85 48 Z" fill="#FF9EB5" opacity="0.9" />
          <circle cx="100" cy="48" r="4" fill="#FF6B8A" />
        </g>
      )
    case 'scarf':
      return (
        <g>
          <ellipse cx="100" cy="158" rx="44" ry="12" fill="#FF8B8B" opacity="0.85" />
          <ellipse cx="100" cy="152" rx="40" ry="9" fill="#FF6B6B" opacity="0.7" />
          <ellipse cx="76" cy="161" rx="11" ry="8" fill="#FF8B8B" />
        </g>
      )
    case 'glasses':
      return (
        <g>
          <circle cx="80" cy="100" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <circle cx="120" cy="100" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="93" y1="100" x2="107" y2="100" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="67" y1="96" x2="60" y2="92" stroke="#9B7FD4" strokeWidth="2" />
          <line x1="133" y1="96" x2="140" y2="92" stroke="#9B7FD4" strokeWidth="2" />
        </g>
      )
    case 'tiny_backpack':
      return (
        <g>
          <rect x="138" y="88" width="22" height="28" rx="5" fill="#A8D8EA" />
          <rect x="140" y="86" width="18" height="8" rx="3" fill="#87CEDF" />
          <line x1="143" y1="86" x2="140" y2="116" stroke="#87CEDF" strokeWidth="2" />
          <line x1="157" y1="86" x2="160" y2="116" stroke="#87CEDF" strokeWidth="2" />
          <rect x="144" y="98" width="10" height="8" rx="2" fill="#87CEDF" />
        </g>
      )
    case 'flower_crown':
      return (
        <g>
          {[64, 79, 94, 109, 124, 137].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="46" r="5" fill={['#FFB3C6', '#FFD6A5', '#C9B8F5', '#B8F5C9', '#A5D6FF', '#FFB3C6'][i % 6]} />
              <circle cx={x} cy="46" r="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <path d="M59 49 Q100 52 142 49" stroke="#86C880" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

export default function GiraffeAvatar({
  bodyColor = '#E8D4B4',
  expression = 'happy',
  accessory = null,
  earVariant = 'classic',
  size = 200,
}: GiraffeAvatarProps) {
  const shadow = darkenColor(bodyColor, 15)
  const blush = '#FFB3B3'
  const nostril = darkenColor(bodyColor, 40)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ossicones (behind head) */}
      <Ossicones bodyColor={bodyColor} earVariant={earVariant} />

      {/* Small rounded ears on sides */}
      <ellipse cx="40" cy="98" rx="16" ry="12" fill={bodyColor} />
      <ellipse cx="160" cy="98" rx="16" ry="12" fill={bodyColor} />

      {/* Neck stub */}
      <ellipse cx="100" cy="162" rx="28" ry="14" fill={bodyColor} />

      {/* Head */}
      <ellipse cx="100" cy="108" rx="66" ry="60" fill={bodyColor} />

      {/* Spots on face */}
      <Spots color={bodyColor} />

      {/* Cheeks */}
      <ellipse cx="63" cy="116" rx="14" ry="9" fill={blush} opacity="0.35" />
      <ellipse cx="137" cy="116" rx="14" ry="9" fill={blush} opacity="0.35" />

      {/* Eyes */}
      <Eyes expression={expression} />

      {/* Nostril dots */}
      <circle cx="95" cy="124" r="3" fill={nostril} opacity="0.6" />
      <circle cx="105" cy="124" r="3" fill={nostril} opacity="0.6" />

      {/* Mouth */}
      <path d="M94 130 Q100 136 106 130" stroke={shadow} strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Accessory */}
      {accessory && <Accessory type={accessory} />}
    </svg>
  )
}
