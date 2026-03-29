import { AvatarConfig } from '@/types/avatar'

interface DogAvatarProps extends Partial<AvatarConfig> {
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
          <path d="M76 103 Q83 96 90 103" stroke="#3a2a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M110 103 Q117 96 124 103" stroke="#3a2a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )
    case 'focused':
      return (
        <g>
          <ellipse cx="83" cy="103" rx="8" ry="8" fill="#3a2a1a" />
          <circle cx="87" cy="100" r="2.5" fill="white" />
          <ellipse cx="117" cy="103" rx="8" ry="8" fill="#3a2a1a" />
          <circle cx="121" cy="100" r="2.5" fill="white" />
        </g>
      )
    case 'sleepy':
      return (
        <g>
          <path d="M75 103 Q83 103 91 103" stroke="#3a2a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M75 101 Q83 106 91 101" fill={`rgba(58,42,26,0.2)`} />
          <path d="M109 103 Q117 103 125 103" stroke="#3a2a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M109 101 Q117 106 125 101" fill={`rgba(58,42,26,0.2)`} />
        </g>
      )
    case 'excited':
      return (
        <g>
          <ellipse cx="83" cy="102" rx="10" ry="10" fill="#3a2a1a" />
          <circle cx="88" cy="97" r="3.5" fill="white" />
          <ellipse cx="117" cy="102" rx="10" ry="10" fill="#3a2a1a" />
          <circle cx="122" cy="97" r="3.5" fill="white" />
        </g>
      )
    case 'cozy':
    default:
      return (
        <g>
          <path d="M76 102 Q83 99 90 102" stroke="#3a2a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M110 102 Q117 99 124 102" stroke="#3a2a1a" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      )
  }
}

function Ears({ bodyColor, earVariant }: { bodyColor: string; earVariant: string }) {
  const inner = lightenColor(bodyColor, 40)
  switch (earVariant) {
    case 'folded':
      return (
        <g>
          <ellipse cx="62" cy="82" rx="18" ry="14" fill={bodyColor} transform="rotate(-20, 62, 82)" />
          <ellipse cx="138" cy="82" rx="18" ry="14" fill={bodyColor} transform="rotate(20, 138, 82)" />
        </g>
      )
    case 'fluffy':
      return (
        <g>
          <ellipse cx="58" cy="78" rx="24" ry="20" fill={bodyColor} />
          <ellipse cx="58" cy="78" rx="18" ry="14" fill={inner} />
          <circle cx="48" cy="65" r="8" fill={bodyColor} />
          <circle cx="60" cy="58" r="8" fill={bodyColor} />
          <ellipse cx="142" cy="78" rx="24" ry="20" fill={bodyColor} />
          <ellipse cx="142" cy="78" rx="18" ry="14" fill={inner} />
          <circle cx="152" cy="65" r="8" fill={bodyColor} />
          <circle cx="140" cy="58" r="8" fill={bodyColor} />
        </g>
      )
    default: // classic floppy ears
      return (
        <g>
          <ellipse cx="58" cy="96" rx="22" ry="30" fill={bodyColor} />
          <ellipse cx="58" cy="96" rx="16" ry="23" fill={inner} />
          <ellipse cx="142" cy="96" rx="22" ry="30" fill={bodyColor} />
          <ellipse cx="142" cy="96" rx="16" ry="23" fill={inner} />
        </g>
      )
  }
}

function Accessory({ type }: { type: string }) {
  switch (type) {
    case 'bow':
      return (
        <g>
          <path d="M85 50 Q100 40 100 50 Q100 40 115 50 Q100 56 100 50 Q100 56 85 50 Z" fill="#FF9EB5" opacity="0.9" />
          <circle cx="100" cy="50" r="4" fill="#FF6B8A" />
        </g>
      )
    case 'scarf':
      return (
        <g>
          <ellipse cx="100" cy="160" rx="44" ry="12" fill="#FF8B8B" opacity="0.85" />
          <ellipse cx="100" cy="154" rx="40" ry="9" fill="#FF6B6B" opacity="0.7" />
          <ellipse cx="76" cy="163" rx="11" ry="8" fill="#FF8B8B" />
        </g>
      )
    case 'glasses':
      return (
        <g>
          <circle cx="83" cy="103" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <circle cx="117" cy="103" r="13" fill="none" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="96" y1="103" x2="104" y2="103" stroke="#9B7FD4" strokeWidth="2.5" />
          <line x1="70" y1="99" x2="63" y2="95" stroke="#9B7FD4" strokeWidth="2" />
          <line x1="130" y1="99" x2="137" y2="95" stroke="#9B7FD4" strokeWidth="2" />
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
          {[62, 77, 92, 107, 122, 137].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="54" r="5" fill={['#FFB3C6', '#FFD6A5', '#C9B8F5', '#B8F5C9', '#A5D6FF', '#FFB3C6'][i]} />
              <circle cx={x} cy="54" r="2.5" fill="white" opacity="0.7" />
            </g>
          ))}
          <path d="M57 57 Q100 60 145 57" stroke="#86C880" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

export default function DogAvatar({
  bodyColor = '#F5E6D3',
  expression = 'happy',
  accessory = null,
  earVariant = 'classic',
  size = 200,
}: DogAvatarProps) {
  const shadow = darkenColor(bodyColor, 15)
  const nose = darkenColor(bodyColor, 55)
  const blush = '#FFB3B3'
  const muzzle = lightenColor(bodyColor, 25)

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

      {/* Muzzle */}
      <ellipse cx="100" cy="122" rx="22" ry="18" fill={muzzle} />

      {/* Cheeks */}
      <ellipse cx="63" cy="118" rx="14" ry="9" fill={blush} opacity="0.4" />
      <ellipse cx="137" cy="118" rx="14" ry="9" fill={blush} opacity="0.4" />

      {/* Eyes */}
      <Eyes expression={expression} />

      {/* Nose */}
      <ellipse cx="100" cy="115" rx="8" ry="6" fill={nose} />
      <ellipse cx="97" cy="113" rx="2.5" ry="1.5" fill="white" opacity="0.4" />

      {/* Mouth */}
      {expression === 'excited' ? (
        <g>
          <path d="M92 122 Q100 130 108 122" stroke={shadow} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <ellipse cx="100" cy="128" rx="6" ry="4" fill="#FF9EB5" />
        </g>
      ) : (
        <path d="M93 122 Q100 128 107 122" stroke={shadow} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      {/* Accessory */}
      {accessory && <Accessory type={accessory} />}
    </svg>
  )
}
