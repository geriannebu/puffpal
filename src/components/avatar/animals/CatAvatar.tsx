import { AvatarConfig } from '@/types/avatar'

interface CatAvatarProps extends Partial<AvatarConfig> {
  size?: number
}

function darkenColor(hex: string, amount: number = 20): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, (num >> 16) - amount)
  const g = Math.max(0, ((num >> 8) & 0xff) - amount)
  const b = Math.max(0, (num & 0xff) - amount)
  return `rgb(${r},${g},${b})`
}

function lightenColor(hex: string, amount: number = 30): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, (num >> 16) + amount)
  const g = Math.min(255, ((num >> 8) & 0xff) + amount)
  const b = Math.min(255, (num & 0xff) + amount)
  return `rgb(${r},${g},${b})`
}

function Eyes({ expression }: { expression: string }) {
  switch (expression) {
    case 'happy':
      return (
        <g>
          <path d="M76 105 Q82 98 88 105" stroke="#4a3728" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M112 105 Q118 98 124 105" stroke="#4a3728" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'focused':
      return (
        <g>
          <ellipse cx="82" cy="104" rx="7" ry="7" fill="#4a3728" />
          <circle cx="85" cy="101" r="2" fill="white" />
          <ellipse cx="118" cy="104" rx="7" ry="7" fill="#4a3728" />
          <circle cx="121" cy="101" r="2" fill="white" />
        </g>
      )
    case 'sleepy':
      return (
        <g>
          <path d="M75 104 Q82 104 89 104" stroke="#4a3728" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M75 102 Q82 107 89 102" stroke="#4a3728" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
          <path d="M111 104 Q118 104 125 104" stroke="#4a3728" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M111 102 Q118 107 125 102" stroke="#4a3728" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
        </g>
      )
    case 'excited':
      return (
        <g>
          <ellipse cx="82" cy="103" rx="9" ry="9" fill="#4a3728" />
          <circle cx="86" cy="99" r="3" fill="white" />
          <ellipse cx="118" cy="103" rx="9" ry="9" fill="#4a3728" />
          <circle cx="122" cy="99" r="3" fill="white" />
        </g>
      )
    case 'cozy':
    default:
      return (
        <g>
          <path d="M75 104 Q82 100 89 104" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M111 104 Q118 100 125 104" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )
  }
}

function Ears({ bodyColor, earVariant }: { bodyColor: string; earVariant: string }) {
  const inner = lightenColor(bodyColor, 60)
  switch (earVariant) {
    case 'folded':
      return (
        <g>
          <path d="M52 75 Q58 55 75 65 Q65 75 60 82 Z" fill={bodyColor} />
          <path d="M54 74 Q59 60 72 67 Q64 74 61 79 Z" fill={inner} />
          <path d="M148 75 Q142 55 125 65 Q135 75 140 82 Z" fill={bodyColor} />
          <path d="M146 74 Q141 60 128 67 Q136 74 139 79 Z" fill={inner} />
        </g>
      )
    case 'fluffy':
      return (
        <g>
          <path d="M48 82 Q52 52 72 58 Q65 72 62 85 Z" fill={bodyColor} />
          <path d="M50 80 Q54 56 69 61 Q64 70 61 82 Z" fill={inner} />
          <circle cx="56" cy="58" r="5" fill={bodyColor} />
          <circle cx="62" cy="52" r="5" fill={bodyColor} />
          <path d="M148 82 Q148 52 128 58 Q135 72 138 85 Z" fill={bodyColor} />
          <path d="M150 80 Q146 56 131 61 Q136 70 139 82 Z" fill={inner} />
          <circle cx="144" cy="58" r="5" fill={bodyColor} />
          <circle cx="138" cy="52" r="5" fill={bodyColor} />
        </g>
      )
    default: // classic
      return (
        <g>
          <path d="M52 80 Q55 48 78 62 Z" fill={bodyColor} />
          <path d="M55 78 Q58 54 75 64 Z" fill={inner} />
          <path d="M148 80 Q145 48 122 62 Z" fill={bodyColor} />
          <path d="M145 78 Q142 54 125 64 Z" fill={inner} />
        </g>
      )
  }
}

function Accessory({ type, bodyColor }: { type: string; bodyColor: string }) {
  switch (type) {
    case 'bow':
      return (
        <g>
          <path d="M85 52 Q100 42 100 52 Q100 42 115 52 Q100 58 100 52 Q100 58 85 52 Z" fill="#FF9EB5" opacity="0.9" />
          <circle cx="100" cy="52" r="4" fill="#FF6B8A" />
        </g>
      )
    case 'scarf':
      return (
        <g>
          <ellipse cx="100" cy="160" rx="42" ry="12" fill="#FF8B8B" opacity="0.85" />
          <ellipse cx="100" cy="155" rx="38" ry="9" fill="#FF6B6B" opacity="0.7" />
          <ellipse cx="78" cy="162" rx="10" ry="7" fill="#FF8B8B" />
        </g>
      )
    case 'glasses':
      return (
        <g>
          <circle cx="82" cy="104" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <circle cx="118" cy="104" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="95" y1="104" x2="105" y2="104" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="69" y1="100" x2="62" y2="96" stroke="#9B7FD4" strokeWidth="2" />
          <line x1="131" y1="100" x2="138" y2="96" stroke="#9B7FD4" strokeWidth="2" />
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
          {[60, 75, 90, 105, 120, 135, 150].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="52" r="5" fill={['#FFB3C6', '#FFD6A5', '#C9B8F5', '#B8F5C9', '#A5D6FF'][i % 5]} />
              <circle cx={x} cy="52" r="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <path d="M55 55 Q100 58 145 55" stroke="#86C880" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

export default function CatAvatar({
  bodyColor = '#F5E6D3',
  expression = 'happy',
  accessory = null,
  earVariant = 'classic',
  size = 200,
}: CatAvatarProps) {
  const shadow = darkenColor(bodyColor, 15)
  const nose = darkenColor(bodyColor, 40)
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
      <circle cx="100" cy="108" r="68" fill={bodyColor} />

      {/* Cheek shading */}
      <ellipse cx="60" cy="118" rx="16" ry="10" fill={blush} opacity="0.35" />
      <ellipse cx="140" cy="118" rx="16" ry="10" fill={blush} opacity="0.35" />

      {/* Eyes */}
      <Eyes expression={expression} />

      {/* Nose */}
      <path d="M97 117 L103 117 L100 121 Z" fill={nose} />

      {/* Mouth */}
      <path d="M94 123 Q100 129 106 123" stroke={shadow} strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Whiskers left */}
      <line x1="55" y1="118" x2="88" y2="120" stroke={shadow} strokeWidth="1" opacity="0.6" />
      <line x1="55" y1="125" x2="88" y2="123" stroke={shadow} strokeWidth="1" opacity="0.6" />

      {/* Whiskers right */}
      <line x1="145" y1="118" x2="112" y2="120" stroke={shadow} strokeWidth="1" opacity="0.6" />
      <line x1="145" y1="125" x2="112" y2="123" stroke={shadow} strokeWidth="1" opacity="0.6" />

      {/* Accessory */}
      {accessory && <Accessory type={accessory} bodyColor={bodyColor} />}
    </svg>
  )
}
