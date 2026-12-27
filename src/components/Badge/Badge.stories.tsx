import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  argTypes: {
    variant: {
      control: 'select',
      options: ['sage', 'apricot', 'muted', 'juniper', 'error'],
    },
  },
  args: {
    children: 'Active',
    variant: 'sage',
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      <Badge variant="sage" icon="check-circle">
        Active
      </Badge>
      <Badge variant="apricot" icon="calendar">
        Scheduled
      </Badge>
      <Badge variant="muted">Archived</Badge>
      <Badge variant="juniper" icon="video">
        Live Now
      </Badge>
      <Badge variant="error" icon="alert-circle">
        Cancelled
      </Badge>
    </div>
  ),
}
