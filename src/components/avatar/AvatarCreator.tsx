'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AvatarConfig,
  AnimalType,
  EarVariant,
  Expression,
  Accessory,
  BODY_COLORS,
  ANIMAL_LABELS,
  ACCESSORY_LABELS,
  EXPRESSION_LABELS,
  EAR_VARIANT_LABELS,
} from '@/types/avatar'
import AvatarDisplay from './AvatarDisplay'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface AvatarCreatorProps {
  initialConfig?: Partial<AvatarConfig>
  onSave: (config: AvatarConfig) => void
  isLoading?: boolean
}

const ANIMAL_EMOJIS: Record<AnimalType, string> = {
  cat: '🐱',
  dog: '🐶',
  rabbit: '🐰',
  giraffe: '🦒',
  capybara: '🦫',
}

const EXPRESSION_EMOJIS: Record<Expression, string> = {
  happy: '😊',
  focused: '🎯',
  sleepy: '😴',
  excited: '✨',
  cozy: '🍵',
}

const DEFAULT_CONFIG: AvatarConfig = {
  name: '',
  animalType: 'cat',
  bodyColor: '#F5E6D3',
  earVariant: 'classic',
  expression: 'happy',
  accessory: null,
}

export default function AvatarCreator({ initialConfig, onSave, isLoading }: AvatarCreatorProps) {
  const [config, setConfig] = useState<AvatarConfig>({
    ...DEFAULT_CONFIG,
    ...initialConfig,
  })
  const [configKey, setConfigKey] = useState(0)

  function update<K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]) {
    setConfig((prev) => ({ ...prev, [key]: value }))
    setConfigKey((k) => k + 1)
  }

  const handleSubmit = () => {
    if (!config.name.trim()) return
    onSave(config)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full">
      {/* Live Preview */}
      <div className="flex flex-col items-center justify-start lg:sticky lg:top-8 lg:self-start">
        <div className="bg-gradient-to-b from-puff-cream to-puff-lavender/30 rounded-3xl p-8 flex flex-col items-center gap-4 min-w-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={configKey}
              initial={{ scale: 0.92, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <AvatarDisplay avatar={config} size={180} />
            </motion.div>
          </AnimatePresence>
          {config.name ? (
            <motion.div
              key={config.name}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-lg font-display font-bold text-gray-800">{config.name}</p>
              <p className="text-sm text-gray-400 font-body">Your companion ✨</p>
            </motion.div>
          ) : (
            <p className="text-sm text-gray-400 font-body italic">Name your companion below</p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 space-y-6">
        {/* Name */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Name Your Companion</h3>
          <Input
            placeholder="e.g. Biscuit, Mochi, Pudding..."
            value={config.name}
            onChange={(e) => update('name', e.target.value)}
            maxLength={30}
          />
        </section>

        {/* Animal Type */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Choose Your Animal</h3>
          <div className="grid grid-cols-5 gap-2">
            {(Object.keys(ANIMAL_LABELS) as AnimalType[]).map((animal) => (
              <button
                key={animal}
                onClick={() => update('animalType', animal)}
                className={cn(
                  'flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-150',
                  config.animalType === animal
                    ? 'border-puff-purple-400 bg-puff-lavender/40'
                    : 'border-transparent bg-gray-50 hover:bg-puff-lavender/20 hover:border-puff-lavender'
                )}
              >
                <span className="text-2xl">{ANIMAL_EMOJIS[animal]}</span>
                <span className="text-xs font-display font-semibold text-gray-600">{ANIMAL_LABELS[animal]}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Body Color */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Body Color</h3>
          <div className="grid grid-cols-5 gap-2">
            {BODY_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => update('bodyColor', color.value)}
                title={color.label}
                className={cn(
                  'flex flex-col items-center gap-1 transition-all duration-150',
                )}
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-full border-2 transition-all duration-150',
                    config.bodyColor === color.value
                      ? 'border-puff-purple-400 scale-110 shadow-puff'
                      : 'border-transparent hover:border-gray-300 hover:scale-105'
                  )}
                  style={{ backgroundColor: color.value }}
                />
                <span className="text-xs text-gray-500 font-body">{color.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Ear Style */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Ear Style</h3>
          <div className="flex gap-2">
            {(Object.keys(EAR_VARIANT_LABELS) as EarVariant[]).map((variant) => (
              <button
                key={variant}
                onClick={() => update('earVariant', variant)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-150',
                  config.earVariant === variant
                    ? 'bg-puff-purple-400 text-white shadow-puff'
                    : 'bg-gray-100 text-gray-600 hover:bg-puff-lavender/40'
                )}
              >
                {EAR_VARIANT_LABELS[variant]}
              </button>
            ))}
          </div>
        </section>

        {/* Expression */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Expression</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(EXPRESSION_LABELS) as Expression[]).map((expr) => (
              <button
                key={expr}
                onClick={() => update('expression', expr)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-150',
                  config.expression === expr
                    ? 'bg-puff-purple-400 text-white shadow-puff'
                    : 'bg-gray-100 text-gray-600 hover:bg-puff-lavender/40'
                )}
              >
                <span>{EXPRESSION_EMOJIS[expr]}</span>
                <span>{EXPRESSION_LABELS[expr]}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Accessory */}
        <section>
          <h3 className="text-sm font-display font-bold text-gray-700 mb-2">Accessory</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => update('accessory', null)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-150',
                config.accessory === null
                  ? 'bg-puff-purple-400 text-white shadow-puff'
                  : 'bg-gray-100 text-gray-600 hover:bg-puff-lavender/40'
              )}
            >
              No Accessory
            </button>
            {(Object.keys(ACCESSORY_LABELS) as (keyof typeof ACCESSORY_LABELS)[]).map((acc) => {
              const ACCESSORY_EMOJIS: Record<string, string> = {
                bow: '🎀',
                scarf: '🧣',
                glasses: '👓',
                tiny_backpack: '🎒',
                flower_crown: '🌸',
              }
              return (
                <button
                  key={acc}
                  onClick={() => update('accessory', acc as Accessory)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-150',
                    config.accessory === acc
                      ? 'bg-puff-purple-400 text-white shadow-puff'
                      : 'bg-gray-100 text-gray-600 hover:bg-puff-lavender/40'
                  )}
                >
                  <span>{ACCESSORY_EMOJIS[acc]}</span>
                  <span>{ACCESSORY_LABELS[acc]}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Submit */}
        <Button
          onClick={handleSubmit}
          disabled={!config.name.trim()}
          isLoading={isLoading}
          size="lg"
          className="w-full"
        >
          {initialConfig?.name ? '✨ Save Changes' : '✨ Create My Companion'}
        </Button>
      </div>
    </div>
  )
}
