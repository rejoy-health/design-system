import type { Meta, StoryObj } from '@storybook/react-vite'
import { GoogleButton } from './GoogleButton'

const meta: Meta<typeof GoogleButton> = {
  title: 'Components/GoogleButton',
  component: GoogleButton,
  args: {
    label: 'Continue with Google',
    loading: false,
    disabled: false,
    fullWidth: true,
  },
}

export default meta
type Story = StoryObj<typeof GoogleButton>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
      <GoogleButton />
      <GoogleButton loading />
      <GoogleButton disabled />
    </div>
  ),
}
