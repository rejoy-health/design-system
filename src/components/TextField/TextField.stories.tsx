import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { TextField } from './TextField'

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  args: {
    label: 'Preferred name',
    placeholder: 'Maya',
    hint: 'Shown to your therapist and group.',
  },
}

export default meta
type Story = StoryObj<typeof TextField>

export const Default: Story = {}

export const AllStates: Story = {
  render: () => (
    <YStack gap="$4" maxWidth={420}>
      <TextField label="Email" placeholder="maya@rejoy.health" />
      <TextField
        label="Phone number"
        optional
        placeholder="(555) 010-2030"
        hint="Used only for session reminders."
      />
      <TextField
        label="Password"
        placeholder="Enter password"
        secureTextEntry
      />
      <TextField
        label="Email"
        defaultValue="invalid-email"
        error="Enter a valid email address."
      />
      <TextField
        label="What brings you here?"
        multiline
        rows={3}
        placeholder="Take as much or as little space as you need."
      />
      <TextField label="Read-only field" defaultValue="Cohort A" disabled />
    </YStack>
  ),
}
