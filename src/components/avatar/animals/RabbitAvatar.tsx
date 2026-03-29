import { AvatarConfig } from '@/types/avatar'

interface RabbitAvatarProps extends Partial<AvatarConfig> {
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
          <path d="M74 108 Q81 101 88 108" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M112 108 Q119 101 126 108" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'focused':
      return (
        <g>
          <ellipse cx="81" cy="107" rx="8" ry="8" fill="#3d2b1a" />
          <circle cx="85" cy="104" r="2.5" fill="white" />
          <ellipse cx="119" cy="107" rx="8" ry="8" fill="#3d2b1a" />
          <circle cx="123" cy="104" r="2.5" fill="white" />
        </g>
      )
    case 'sleepy':
      return (
        <g>
          <path d="M73 107 Q81 107 89 107" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M73 105 Q81 110 89 105" fill="rgba(61,43,26,0.2)" />
          <path d="M111 107 Q119 107 127 107" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M111 105 Q119 110 127 105" fill="rgba(61,43,26,0.2)" />
        </g>
      )
    case 'excited':
      return (
        <g>
          <ellipse cx="81" cy="106" rx="10" ry="10" fill="#3d2b1a" />
          <circle cx="86" cy="101" r="3.5" fill="white" />
          <ellipse cx="119" cy="106" rx="10" ry="10" fill="#3d2b1a" />
          <circle cx="124" cy="101" r="3.5" fill="white" />
        </g>
      )
    case 'cozy':
    default:
      return (
        <g>
          <path d="M75 106 Q81 103 87 106" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M113 106 Q119 103 125 106" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )
  }
}

function Ears({ bodyColor, earVariant }: { bodyColor: string; earVariant: string }) {
  switch (earVariant) {
    case 'folded':
      return (
        <g>
          <ellipse cx="78" cy="50" rx="14" ry="30" fill={bodyColor} transform="rotate(30, 78, 50)" />
          <ellipse cx="78" cy="50" rx="8" ry="20" fill="#FFB3C6" opacity="0.7" transform="rotate(30, 78, 50)" />
          <ellipse cx="122" cy="50" rx="14" ry="30" fill={bodyColor} transform="rotate(-30, 122, 50)" />
          <ellipse cx="122" cy="50" rx="8" ry="20" fill="#FFB3C6" opacity="0.7" transform="rotate(-30, 122, 50)" />
        </g>
      )
    case 'fluffy':
      return (
        <g>
          <ellipse cx="78" cy="42" rx="18" ry="36" fill={bodyColor} />
          <ellipse cx="78" cy="42" rx="11" ry="27" fill="#FFB3C6" opacity="0.65" />
          <circle cx="68" cy="35" r="8" fill={bodyColor} />
          <circle cx="88" cy="35" r="8" fill={bodyColor} />
          <ellipse cx="122" cy="42" rx="18" ry="36" fill={bodyColor} />
          <ellipse cx="122" cy="42" rx="11" ry="27" fill="#FFB3C6" opacity="0.65" />
          <circle cx="112" cy="35" r="8" fill={bodyColor} />
          <circle cx="132" cy="35" r="8" fill={bodyColor} />
        </g>
      )
    default: // classic upright
      return (
        <g>
          <ellipse cx="78" cy="38" rx="14" ry="38" fill={bodyColor} />
          <ellipse cx="78" cy="38" rx="8" ry="28" fill="#FFB3C6" opacity="0.65" />
          <ellipse cx="122" cy="38" rx="14" ry="38" fill={bodyColor} />
          <ellipse cx="122" cy="38" rx="8" ry="28" fill="#FFB3C6" opacity="0.65" />
        </g>
      )
  }
}

function Accessory({ type }: { type: string }) {
  switch (type) {
    case 'bow':
      return (
        <g>
          <path d="M85 54 Q100 44 100 54 Q100 44 115 54 Q100 60 100 54 Q100 60 85 54 Z" fill="#FF9EB5" opacity="0.9" />
          <circle cx="100" cy="54" r="4" fill="#FF6B8A" />
        </g>
      )
    case 'scarf':
      return (
        <g>
          <ellipse cx="100" cy="162" rx="42" ry="11" fill="#FF8B8B" opacity="0.85" />
          <ellipse cx="100" cy="156" rx="38" ry="8" fill="#FF6B6B" opacity="0.7" />
          <ellipse cx="76" cy="164" rx="10" ry="7" fill="#FF8B8B" />
        </g>
      )
    case 'glasses':
      return (
        <g>
          <circle cx="81" cy="107" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <circle cx="119" cy="107" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="94" y1="107" x2="106" y2="107" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="68" y1="103" x2="60" y2="99" stroke="#9B7FD4" strokeWidth="2" />
          <line x1="132" y1="103" x2="140" y2="99" stroke="#9B7FD4" strokeWidth="2" />
        </g>
      )
    case 'tiny_backpack':
      return (
        <g>
          <rect x="138" y="90" width="22" height="28" rx="5" fill="#A8D8EA" />
          <rect x="140" y="88" width="18" height="8" rx="3" fill="#87CEDF" />
          <line x1="143" y1="88" x2="140" y2="118" stroke="#87CEDF" strokeWidth="2" />
          <line x1="157" y1="88" x2="160" y2="118" stroke="#87CEDF" strokeWidth="2" />
          <rect x="144" y="100" width="10" height="8" rx="2" fill="#87CEDF" />
        </g>
      )
    case 'flower_crown':
      return (
        <g>
          {[64, 79, 94, 109, 124, 136].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="60" r="5" fill={['#FFB3C6', '#FFD6A5', '#C9B8F5', '#B8F5C9', '#A5D6FF', '#FFD6A5'][i]} />
              <circle cx={x} cy="60" r="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <path d="M59 63 Q100 66 141 63" stroke="#86C880" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

export default function RabbitAvatar({
  bodyColor = '#F5F5F5',
  expression = 'happy',
  accessory = null,
  earVariant = 'classic',
  size = 200,
}: RabbitAvatarProps) {
  const shadow = darkenColor(bodyColor, 15)
  const blush = '#FFB3B3'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ears (behind head) */}
      <Ears bodyColor={bodyColor} earVariant={earVariant} />

      {/* Head */}
      <ellipse cx="100" cy="112" rx="64" ry="62" fill={bodyColor} />

      {/* Cheeks */}
      <ellipse cx="62" cy="120" rx="14" ry="9" fill={blush} opacity="0.38" />
      <ellipse cx="138" cy="120" rx="14" ry="9" fill={blush} opacity="0.38" />

      {/* Eyes */}
      <Eyes expression={expression} />

      {/* Nose */}
      <circle cx="100" cy="120" r="4" fill="#FF9EB5" />

      {/* Mouth */}
      <path d="M96 124 Q100 129 104 124" stroke={shadow} strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Whiskers left */}
      <line x1="55" y1="120" x2="88" y2="122" stroke={shadow} strokeWidth="1" opacity="0.5" />
      <line x1="55" y1="127" x2="88" y2="125" stroke={shadow} strokeWidth="1" opacity="0.5" />

      {/* Whiskers right */}
      <line x1="145" y1="120" x2="112" y2="122" stroke={shadow} strokeWidth="1" opacity="0.5" />
      <line x1="145" y1="127" x2="112" y2="125" stroke={shadow} strokeWidth="1" opacity="0.5" />

      {/* Accessory */}
      {accessory && <Accessory type={accessory} />}
    </svg>
  )
}
