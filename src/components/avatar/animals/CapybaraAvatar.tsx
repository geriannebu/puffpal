import { AvatarConfig } from '@/types/avatar'

interface CapybaraAvatarProps extends Partial<AvatarConfig> {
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
          <path d="M72 100 Q79 93 86 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M114 100 Q121 93 128 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'focused':
      return (
        <g>
          <ellipse cx="79" cy="100" rx="8" ry="8" fill="#3d2b1a" />
          <circle cx="83" cy="97" r="2.5" fill="white" />
          <ellipse cx="121" cy="100" rx="8" ry="8" fill="#3d2b1a" />
          <circle cx="125" cy="97" r="2.5" fill="white" />
        </g>
      )
    case 'sleepy':
      return (
        <g>
          <path d="M71 100 Q79 100 87 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M71 98 Q79 103 87 98" fill="rgba(61,43,26,0.2)" />
          <path d="M113 100 Q121 100 129 100" stroke="#3d2b1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M113 98 Q121 103 129 98" fill="rgba(61,43,26,0.2)" />
        </g>
      )
    case 'excited':
      return (
        <g>
          <ellipse cx="79" cy="99" rx="10" ry="10" fill="#3d2b1a" />
          <circle cx="84" cy="94" r="3.5" fill="white" />
          <ellipse cx="121" cy="99" rx="10" ry="10" fill="#3d2b1a" />
          <circle cx="126" cy="94" r="3.5" fill="white" />
        </g>
      )
    case 'cozy':
    default:
      return (
        <g>
          <path d="M73 99 Q79 96 85 99" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M115 99 Q121 96 127 99" stroke="#3d2b1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )
  }
}

function Accessory({ type }: { type: string }) {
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
          <ellipse cx="100" cy="160" rx="48" ry="13" fill="#FF8B8B" opacity="0.85" />
          <ellipse cx="100" cy="154" rx="44" ry="9" fill="#FF6B6B" opacity="0.7" />
          <ellipse cx="72" cy="163" rx="12" ry="8" fill="#FF8B8B" />
        </g>
      )
    case 'glasses':
      return (
        <g>
          <circle cx="79" cy="100" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <circle cx="121" cy="100" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="92" y1="100" x2="108" y2="100" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="66" y1="96" x2="59" y2="92" stroke="#9B7FD4" strokeWidth="2" />
          <line x1="134" y1="96" x2="141" y2="92" stroke="#9B7FD4" strokeWidth="2" />
        </g>
      )
    case 'tiny_backpack':
      return (
        <g>
          <rect x="140" y="86" width="22" height="28" rx="5" fill="#A8D8EA" />
          <rect x="142" y="84" width="18" height="8" rx="3" fill="#87CEDF" />
          <line x1="145" y1="84" x2="142" y2="114" stroke="#87CEDF" strokeWidth="2" />
          <line x1="159" y1="84" x2="162" y2="114" stroke="#87CEDF" strokeWidth="2" />
          <rect x="146" y="96" width="10" height="8" rx="2" fill="#87CEDF" />
        </g>
      )
    case 'flower_crown':
      return (
        <g>
          {[60, 75, 90, 105, 120, 135, 148].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="54" r="5" fill={['#FFB3C6', '#FFD6A5', '#C9B8F5', '#B8F5C9', '#A5D6FF', '#FFD6A5', '#FFB3C6'][i]} />
              <circle cx={x} cy="54" r="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <path d="M55 57 Q100 60 153 57" stroke="#86C880" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

export default function CapybaraAvatar({
  bodyColor = '#C8A87E',
  expression = 'happy',
  accessory = null,
  earVariant = 'classic',
  size = 200,
}: CapybaraAvatarProps) {
  const shadow = darkenColor(bodyColor, 15)
  const snoutColor = darkenColor(bodyColor, 10)
  const nostril = darkenColor(bodyColor, 45)
  const blush = '#FFB3B3'
  const earInner = lightenColor(bodyColor, 40)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Small ears on top */}
      <ellipse cx="68" cy="62" rx="16" ry="13" fill={bodyColor} />
      <ellipse cx="68" cy="62" rx="10" ry="8" fill={earInner} opacity="0.5" />
      <ellipse cx="132" cy="62" rx="16" ry="13" fill={bodyColor} />
      <ellipse cx="132" cy="62" rx="10" ry="8" fill={earInner} opacity="0.5" />

      {/* Wide head */}
      <ellipse cx="100" cy="110" rx="74" ry="60" fill={bodyColor} />

      {/* Wide snout area */}
      <ellipse cx="100" cy="128" rx="38" ry="24" fill={snoutColor} opacity="0.6" />

      {/* Cheeks */}
      <ellipse cx="58" cy="116" rx="15" ry="10" fill={blush} opacity="0.35" />
      <ellipse cx="142" cy="116" rx="15" ry="10" fill={blush} opacity="0.35" />

      {/* Eyes */}
      <Eyes expression={expression} />

      {/* Nostrils */}
      <circle cx="94" cy="128" r="4" fill={nostril} opacity="0.65" />
      <circle cx="106" cy="128" r="4" fill={nostril} opacity="0.65" />

      {/* Wide gentle smile */}
      <path d="M86 136 Q100 146 114 136" stroke={shadow} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Accessory */}
      {accessory && <Accessory type={accessory} />}
    </svg>
  )
}
