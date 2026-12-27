import type { Meta, StoryObj } from '@storybook/react'
import { LoadingScreen } from './LoadingScreen'

const meta: Meta<typeof LoadingScreen> = {
  title: 'Components/LoadingScreen',
  component: LoadingScreen,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    subtitle: 'A gentler way forward.',
    statusText: 'Preparing your space...',
    showWordmark: true,
  },
}

export default meta
type Story = StoryObj<typeof LoadingScreen>

export const Default: Story = {}
