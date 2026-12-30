import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider } from './Divider'

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  args: {
    label: 'or with email',
  },
}

export default meta
type Story = StoryObj<typeof Divider>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 400 }}>
      <Divider />
      <Divider label="or" />
      <Divider label="or use your email and password" />
    </div>
  ),
}
