import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { Alert } from './Alert'

const meta: Meta<typeof Alert> = {
  title: 'Components/Alert',
  component: Alert,
  args: {
    tone: 'calm',
    children: 'Only the clinicians you choose can read your intake notes.',
  },
  argTypes: {
    tone: { control: 'select', options: ['error', 'success', 'calm', 'warm'] },
  },
}

export default meta
type Story = StoryObj<typeof Alert>

export const Default: Story = {}

export const AllTones: Story = {
  render: () => (
    <YStack gap="$3" maxWidth={480}>
      <Alert tone="calm">
        Only the clinicians you pick can read your intake notes.
      </Alert>
      <Alert tone="warm">
        Your next group session starts in 15 minutes.
      </Alert>
      <Alert tone="success" onDismiss={() => {}}>
        Invitation sent to maya@rejoy.health.
      </Alert>
      <Alert tone="error">
        Could not save changes. Check your connection and try again.
      </Alert>
    </YStack>
  ),
}
