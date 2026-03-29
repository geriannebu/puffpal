import { AvatarConfig } from '@/types/avatar'
import CatAvatar from './animals/CatAvatar'
import DogAvatar from './animals/DogAvatar'
import RabbitAvatar from './animals/RabbitAvatar'
import GiraffeAvatar from './animals/GiraffeAvatar'
import CapybaraAvatar from './animals/CapybaraAvatar'
import { cn } from '@/lib/utils'

interface AvatarDisplayProps {
  avatar: Partial<AvatarConfig>
  size?: number
  selected?: boolean
  className?: string
  showName?: boolean
}

export default function AvatarDisplay({
  avatar,
  size = 200,
  selected = false,
  className,
  showName = false,
}: AvatarDisplayProps) {
  const { animalType = 'cat', bodyColor = '#F5E6D3', expression = 'happy', accessory = null, earVariant = 'classic', name } = avatar

  const AnimalComponent = {
    cat: CatAvatar,
    dog: DogAvatar,
    rabbit: RabbitAvatar,
    giraffe: GiraffeAvatar,
    capybara: CapybaraAvatar,
  }[animalType] || CatAvatar

  return (
    <div
      className={cn(
        'inline-flex flex-col items-center gap-1',
        className
      )}
    >
      <div
        className={cn(
          'rounded-full overflow-hidden transition-all duration-200',
          selected && 'ring-4 ring-puff-purple-400 ring-offset-2 shadow-puff-lg'
        )}
        style={{ width: size, height: size }}
      >
        <AnimalComponent
          bodyColor={bodyColor}
          expression={expression as any}
          accessory={accessory as any}
          earVariant={earVariant as any}
          size={size}
        />
      </div>
      {showName && name && (
        <p className="text-sm font-display font-semibold text-gray-700 mt-1">{name}</p>
      )}
    </div>
  )
}
