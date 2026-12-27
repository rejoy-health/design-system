import type { Meta, StoryObj } from '@storybook/react'
import { XStack, YStack } from 'tamagui'
import { Avatar } from './Avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  args: {
    initials: 'MT',
    tone: 'sandstone',
    size: 'md',
    name: 'Maya Tal',
  },
  argTypes: {
    tone: { control: 'select', options: ['sandstone', 'sage', 'apricot'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Default: Story = {}

export const AllVariants: Story = {
  render: () => (
    <YStack gap="$4">
      <XStack gap="$3" alignItems="center">
        <Avatar initials="MT" size="sm" tone="sandstone" />
        <Avatar initials="MT" size="md" tone="sandstone" />
        <Avatar initials="MT" size="lg" tone="sandstone" />
        <Avatar initials="MT" size="xl" tone="sandstone" />
      </XStack>
      <XStack gap="$3" alignItems="center">
        <Avatar initials="DO" tone="sandstone" name="Dr. Ortiz" />
        <Avatar initials="AL" tone="sage" name="Ava Lin" />
        <Avatar initials="SR" tone="apricot" name="Sam Rivera" />
      </XStack>
    </YStack>
  ),
}
