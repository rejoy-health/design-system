import type { ReactNode } from 'react'
import { View, XStack, YStack, styled } from 'tamagui'
import { Icon } from '../../components/Icon'
import { Sidebar, type SidebarProps } from '../Sidebar'

const MenuButton = styled(View, {
  name: 'AppShellMenuButton',
  render: 'button',
  padding: 6,
  borderRadius: '$sm',
  borderWidth: 0,
  backgroundColor: 'transparent hover:backgroundSubtle',
  cursor: 'pointer',
})

export interface AppShellProps {
  sidebar: Omit<SidebarProps, 'className' | 'mobileOpen' | 'onMobileClose'>
  mobileNavOpen: boolean
  onMobileNavOpen: () => void
  onMobileNavClose: () => void
  topbarLeading?: ReactNode
  topbarTrailing?: ReactNode
  children: ReactNode
}

export function AppShell({
  sidebar,
  mobileNavOpen,
  onMobileNavOpen,
  onMobileNavClose,
  topbarLeading,
  topbarTrailing,
  children,
}: AppShellProps) {
  return (
    <XStack
      minHeight="100vh"
      width="100%"
      alignItems="flex-start"
      backgroundColor="backgroundApp"
    >
      <Sidebar
        {...sidebar}
        className="hidden lg:flex"
        mobileOpen={mobileNavOpen}
        onMobileClose={onMobileNavClose}
      />

      <YStack flex={1} minWidth={0} minHeight="100vh">
        <XStack
          render="header"
          position="sticky"
          top={0}
          zIndex={40}
          height={64}
          flexShrink={0}
          alignItems="center"
          justifyContent="space-between"
          gap="$4"
          paddingHorizontal="$6"
          backgroundColor="background"
          borderBottomWidth={1}
          borderBottomColor="borderColorSubtle"
        >
          <XStack alignItems="center" gap="$3">
            <MenuButton
              aria-label="Open navigation"
              className="lg:hidden"
              onPress={onMobileNavOpen}
            >
              <Icon name="menu" size="md" color="colorHeading" />
            </MenuButton>
            {topbarLeading}
          </XStack>
          {topbarTrailing}
        </XStack>

        <View render="main" flex={1}>
          <View
            width="100%"
            maxWidth={1180}
            marginHorizontal="auto"
            paddingHorizontal="$6"
            paddingVertical="$8"
          >
            {children}
          </View>
        </View>
      </YStack>
    </XStack>
  )
}
