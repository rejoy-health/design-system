import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Text, XStack, YStack } from 'tamagui'
import { Toggle } from './Toggle'

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
}

export default meta
type Story = StoryObj<typeof Toggle>

function ToggleDemo() {
  const [reminders, setReminders] = useState(true)
  const [sharing, setSharing] = useState(false)

  return (
    <YStack gap="$4" maxWidth={360} padding="$4">
      <XStack alignItems="center" justifyContent="space-between">
        <Text id="reminders-label" fontFamily="$body" fontSize="$sm" color="color">
          Daily reminders
        </Text>
        <Toggle
          checked={reminders}
          onChange={setReminders}
          labelledBy="reminders-label"
        />
      </XStack>

      <XStack alignItems="center" justifyContent="space-between">
        <Text id="sharing-label" fontFamily="$body" fontSize="$sm" color="color">
          Clinician data sharing
        </Text>
        <Toggle
          checked={sharing}
          onChange={setSharing}
          labelledBy="sharing-label"
        />
      </XStack>

      <XStack alignItems="center" justifyContent="space-between">
        <Text id="disabled-label" fontFamily="$body" fontSize="$sm" color="colorMuted">
          Archived preferences
        </Text>
        <Toggle
          checked={false}
          onChange={() => {}}
          labelledBy="disabled-label"
          disabled
        />
      </XStack>
    </YStack>
  )
}

export const AllVariants: Story = {
  render: () => <ToggleDemo />,
}
