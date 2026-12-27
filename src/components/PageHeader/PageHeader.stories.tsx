import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '../Button'
import { PageHeader } from './PageHeader'

const meta: Meta<typeof PageHeader> = {
  title: 'Components/PageHeader',
  component: PageHeader,
  args: {
    eyebrow: 'Directory',
    title: 'Users & invitations',
    description: 'Manage clinicians, administrators, and pending invitations.',
    backLabel: 'Back to dashboard',
  },
}

export default meta
type Story = StoryObj<typeof PageHeader>

export const Default: Story = {
  render: (args) => (
    <PageHeader
      {...args}
      onBack={() => {}}
      actions={<Button variant="primary">Invite user</Button>}
    />
  ),
}
