import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordRequirements } from './PasswordRequirements'

const meta: Meta<typeof PasswordRequirements> = {
  title: 'Components/PasswordRequirements',
  component: PasswordRequirements,
  args: {
    rules: [
      { id: 'length', label: 'At least 8 characters', passed: true },
      { id: 'upper', label: 'One uppercase letter', passed: true },
      { id: 'number', label: 'One number', passed: false },
    ],
  },
}

export default meta
type Story = StoryObj<typeof PasswordRequirements>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <PasswordRequirements
      rules={[
        { id: 'length', label: 'At least 8 characters', passed: true },
        { id: 'upper', label: 'One uppercase letter', passed: true },
        { id: 'number', label: 'One number', passed: false },
      ]}
    />
  ),
}
