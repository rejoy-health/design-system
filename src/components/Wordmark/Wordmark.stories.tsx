import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { Wordmark } from './Wordmark'

const meta: Meta<typeof Wordmark> = {
  title: 'Components/Wordmark',
  component: Wordmark,
  args: {
    size: 34,
    showMark: true,
  },
}

export default meta
type Story = StoryObj<typeof Wordmark>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <YStack gap="$4">
      <Wordmark size={34} />
      <Wordmark size={28} />
      <Wordmark showMark={false} />
    </YStack>
  ),
}
