import { createAnimations as createCssAnimations } from '@tamagui/animations-css/extras'
import { createAnimations as createNativeAnimations } from '@tamagui/animations-react-native'
import { isWeb } from 'tamagui'

export const animationPresets = {
  quick: {
    type: 'timing',
    duration: 150,
    easing: 'ease-out',
  },
  press: {
    type: 'spring',
    duration: 220,
    bounce: 0.15,
  },
  smooth: {
    type: 'spring',
    duration: 350,
    bounce: 0.1,
  },
} as const

export const animations = isWeb
  ? createCssAnimations(animationPresets)
  : createNativeAnimations(animationPresets)
