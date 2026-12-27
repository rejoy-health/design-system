import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { Select, type SelectOption } from './Select'

const ROLE_OPTIONS: readonly SelectOption<'clinician' | 'admin' | 'member'>[] = [
  { value: 'clinician', label: 'Clinician' },
  { value: 'admin', label: 'Administrator' },
  { value: 'member', label: 'Group member' },
]

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
}

export default meta
type Story = StoryObj<typeof Select>

function SelectDemo() {
  const [role, setRole] = useState<'clinician' | 'admin' | 'member'>('clinician')

  return (
    <YStack gap="$4" maxWidth={360}>
      <Select
        label="Role"
        hint="Determines permissions in the backoffice."
        options={ROLE_OPTIONS}
        value={role}
        onValueChange={setRole}
      />
      <Select
        label="Disabled select"
        disabled
        options={ROLE_OPTIONS}
        value={role}
        onValueChange={setRole}
      />
    </YStack>
  )
}

export const Default: Story = {
  render: () => <SelectDemo />,
}
