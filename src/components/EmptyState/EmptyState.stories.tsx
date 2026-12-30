import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState } from './EmptyState'

const meta: Meta<typeof EmptyState> = {
  title: 'Components/EmptyState',
  component: EmptyState,
  args: {
    icon: 'calendar',
    title: 'No sessions scheduled yet',
    description:
      'Once your care team schedules a video session for you, it will appear here.',
    action: {
      label: 'Refresh',
      variant: 'secondary',
      onPress: () => {},
    },
  },
}

export default meta
type Story = StoryObj<typeof EmptyState>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <EmptyState
        icon="calendar"
        title="No sessions scheduled yet"
        description="Once your care team schedules a video session for you, it will appear here."
        action={{ label: 'Refresh', variant: 'secondary', onPress: () => {} }}
      />
      <EmptyState
        icon="alert-circle"
        tone="danger"
        title="Could not load your schedule"
        description="Check your connection and try again."
        action={{ label: 'Try again', variant: 'juniper', onPress: () => {} }}
      />
    </div>
  ),
}
