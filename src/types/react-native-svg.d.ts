declare module 'react-native-svg' {
  import type { ComponentType, ReactNode } from 'react'

  export interface SvgProps {
    width?: number | string
    height?: number | string
    viewBox?: string
    fill?: string
    stroke?: string
    strokeWidth?: number | string
    strokeLinecap?: 'butt' | 'round' | 'square'
    strokeLinejoin?: 'miter' | 'round' | 'bevel'
    accessible?: boolean
    accessibilityElementsHidden?: boolean
    importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants'
    children?: ReactNode
  }

  export interface PathProps {
    d: string
    stroke?: string
    strokeWidth?: number | string
    strokeLinecap?: 'butt' | 'round' | 'square'
    fill?: string
  }

  export interface CircleProps {
    cx: number | string
    cy: number | string
    r: number | string
    fill?: string
    stroke?: string
  }

  export interface RectProps {
    x?: number | string
    y?: number | string
    width: number | string
    height: number | string
    rx?: number | string
  }

  export const Rect: ComponentType<RectProps>
  export const Svg: ComponentType<SvgProps>
  export const Path: ComponentType<PathProps>
  export const Circle: ComponentType<CircleProps>
}
