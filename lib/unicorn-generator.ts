import { UnicornFeatures } from '@/types/unicorn'

const COLORS = [
  '#FF6B9D', '#C44569', '#FF8B94', '#FFC1CC',
  '#FFB6C1', '#FF69B4', '#FF1493', '#FF00FF',
  '#9370DB', '#BA55D3', '#DA70D6', '#EE82EE',
  '#FF00FF', '#FF00CC', '#FF0099', '#FF0066',
  '#FF3366', '#FF6699', '#FF99CC', '#FFCCFF'
]

const ACCESSORIES = [
  'star-crown',
  'rainbow-hat',
  'sparkle-glasses',
  'flower-crown',
  'bow-tie',
  'pearl-necklace',
  'sunflower',
  null
]

const HAIR_STYLES = [
  'curly',
  'wavy',
  'straight',
  'bouncy',
  'flowing',
  'sparkly'
]

export function generateRandomUnicornFeatures(): UnicornFeatures {
  const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)]
  const getRandomAccessory = () => ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)]
  const getRandomHairStyle = () => HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)]
  const getRandomSize = () => 0.8 + Math.random() * 0.6 // Between 0.8 and 1.4

  // Random initial position within bounds
  const position = {
    x: (Math.random() - 0.5) * 10,
    y: (Math.random() - 0.5) * 5,
    z: (Math.random() - 0.5) * 10,
  }

  // Random initial velocity
  const velocity = {
    x: (Math.random() - 0.5) * 0.1,
    y: (Math.random() - 0.5) * 0.1,
    z: (Math.random() - 0.5) * 0.1,
  }

  return {
    bodyColor: getRandomColor(),
    maneColor: getRandomColor(),
    tailColor: getRandomColor(),
    hornColor: getRandomColor(),
    accessory: getRandomAccessory(),
    hairStyle: getRandomHairStyle(),
    size: getRandomSize(),
    position,
    velocity,
  }
}

