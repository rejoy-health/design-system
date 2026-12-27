import type { Meta, StoryObj } from '@storybook/react'
import { YStack } from 'tamagui'
import { ActionCard } from './ActionCard'

const meta: Meta<typeof ActionCard> = {
  title: 'Components/ActionCard',
  component: ActionCard,
}

export default meta
type Story = StoryObj<typeof ActionCard>

export const AllStates: Story = {
  render: () => (
    <YStack gap="$4" maxWidth={420}>
      <ActionCard
        title="Postpartum Circle"
        badge={{ label: 'Live', variant: 'juniper' }}
        meta="Wed, Dec 23, 5:00 PM – 6:00 PM"
        action={{ label: 'Join session', onPress: () => {} }}
      />
      <ActionCard
        title="Perinatal Support Group"
        badge={{ label: 'Scheduled', variant: 'sage' }}
        description="Weekly guided cohort focused on grounding and peer support."
        meta="Starts Thu, Dec 24, 3:00 PM"
        action={{ label: 'Join session', onPress: () => {}, disabled: true }}
      />
    </YStack>
  ),
}
