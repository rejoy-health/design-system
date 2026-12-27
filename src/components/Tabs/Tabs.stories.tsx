import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { Tabs, type TabOption } from './Tabs'

const SAMPLE_ITEMS: readonly TabOption<'members' | 'sessions' | 'notes'>[] = [
  { id: 'members', label: 'Members', icon: 'user', count: 8 },
  { id: 'sessions', label: 'Sessions', icon: 'calendar', count: 12 },
  { id: 'notes', label: 'Notes' },
]

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
}

export default meta
type Story = StoryObj<typeof Tabs>

function AllVariantsDemo() {
  const [pillTab, setPillTab] = useState<'members' | 'sessions' | 'notes'>('members')
  const [underlineTab, setUnderlineTab] = useState<'members' | 'sessions' | 'notes'>('sessions')

  return (
    <YStack gap="$6" maxWidth={560}>
      <Tabs
        variant="pill"
        ariaLabel="Group sections"
        items={SAMPLE_ITEMS}
        value={pillTab}
        onChange={setPillTab}
      />
      <Tabs
        variant="underline"
        ariaLabel="Workspace sections"
        items={SAMPLE_ITEMS}
        value={underlineTab}
        onChange={setUnderlineTab}
      />
    </YStack>
  )
}

export const AllVariants: Story = {
  render: () => <AllVariantsDemo />,
}
