declare module 'react-native-svg' {
  import type { ComponentType, ReactNode } from 'react'

  export interface SvgProps {
    width?: number | string
    height?: number | string
    viewBox?: string
    fill?: string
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

  export const Svg: ComponentType<SvgProps>
  export const Path: ComponentType<PathProps>
  export const Circle: ComponentType<CircleProps>
}
