import type { Meta, StoryObj } from '@storybook/react-vite'
import { Label } from './Label'

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    tone: { control: 'select', options: ['default', 'muted', 'danger'] },
  },
  args: {
    children: 'Email address',
    size: 'md',
    tone: 'default',
  },
}

export default meta
type Story = StoryObj<typeof Label>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Label size="lg" tone="default">
        Large Default Label
      </Label>
      <Label size="md" tone="default">
        Medium Default Label
      </Label>
      <Label size="sm" tone="muted">
        Small Muted Helper Text
      </Label>
      <Label size="sm" tone="danger">
        Small Danger Validation Error
      </Label>
    </div>
  ),
}
