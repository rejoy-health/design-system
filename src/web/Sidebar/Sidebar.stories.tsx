import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Text, View, XStack, YStack } from 'tamagui'
import { Avatar } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { Wordmark } from '../../components/Wordmark'
import { Sidebar, type SidebarNavItem } from './Sidebar'

const meta: Meta<typeof Sidebar> = {
  title: 'Web/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj<typeof Sidebar>

function SidebarDemo() {
  const [activeId, setActiveId] = useState('sessions')

  const items: SidebarNavItem[] = [
    { id: 'home', label: 'Home', icon: 'calendar', active: activeId === 'home', onSelect: () => setActiveId('home') },
    { id: 'sessions', label: 'Sessions', icon: 'video', active: activeId === 'sessions', onSelect: () => setActiveId('sessions') },
    { id: 'users', label: 'Users', icon: 'user', active: activeId === 'users', onSelect: () => setActiveId('users') },
    { id: 'settings', label: 'Settings', icon: 'settings', active: activeId === 'settings', onSelect: () => setActiveId('settings') },
  ]

  return (
    <XStack minHeight={520} backgroundColor="backgroundApp">
      <Sidebar
        header={
          <YStack gap="$2">
            <Wordmark size={34} />
            <Text fontFamily="$body" fontSize="$xs" color="colorMuted">
              Admin workspace
            </Text>
          </YStack>
        }
        items={items}
        footer={
          <YStack gap="$2">
            <XStack alignItems="center" gap="$3" paddingHorizontal="$3" paddingVertical="$2">
              <Avatar initials="MT" size="sm" />
              <YStack flex={1} minWidth={0}>
                <Text fontFamily="$body" fontSize="$sm" fontWeight="500" color="color">
                  maya@rejoy.health
                </Text>
                <Text fontFamily="$body" fontSize="$xs" color="colorMuted">
                  Admin
                </Text>
              </YStack>
            </XStack>
            <Button variant="ghost" fullWidth icon="log-out">
              Sign out
            </Button>
          </YStack>
        }
      />
      <View flex={1} padding="$8">
        <Text fontFamily="$heading" fontSize="$xl" color="colorHeading">
          Active route: {activeId}
        </Text>
      </View>
    </XStack>
  )
}

export const Default: Story = {
  render: () => <SidebarDemo />,
}
