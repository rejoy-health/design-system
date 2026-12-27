import type { ReactNode } from 'react'
import { TamaguiProvider } from 'tamagui'
import type { DesignSystemTheme } from '../themes'
import { tamaguiConfig } from './tamagui.config'

export interface DesignSystemProviderProps {
  children: ReactNode
  theme?: DesignSystemTheme
}

export function DesignSystemProvider({
  children,
  theme = 'light',
}: DesignSystemProviderProps) {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={theme}>
      {children}
    </TamaguiProvider>
  )
}
