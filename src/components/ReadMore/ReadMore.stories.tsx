import type { Meta, StoryObj } from '@storybook/react'
import { Text, YStack } from 'tamagui'
import { ReadMore } from './ReadMore'

const meta: Meta<typeof ReadMore> = {
  title: 'Components/ReadMore',
  component: ReadMore,
}

export default meta
type Story = StoryObj<typeof ReadMore>

export const Default: Story = {
  render: () => (
    <YStack maxWidth={400} gap="$2" padding="$4">
      <Text fontFamily="$body" fontSize="$sm" color="color">
        Your check-in responses help your care team personalize weekly exercise recommendations.
      </Text>
      <ReadMore>
        All biometric summaries and questionnaire scores are encrypted at rest and reviewed solely by certified clinicians during intake review.
      </ReadMore>
    </YStack>
  ),
}
