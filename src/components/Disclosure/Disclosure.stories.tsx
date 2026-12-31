import type { Meta, StoryObj } from '@storybook/react'
import { Text, YStack } from 'tamagui'
import { Card } from '../Card'
import { Disclosure } from './Disclosure'

const meta: Meta<typeof Disclosure> = {
  title: 'Components/Disclosure',
  component: Disclosure,
}

export default meta
type Story = StoryObj<typeof Disclosure>

export const Default: Story = {
  render: () => (
    <YStack maxWidth={400} gap="$4">
      <Disclosure label="Session notes" count={3} description="Recorded by clinician">
        <Text fontFamily="$body" fontSize="$sm" color="color">
          Patient reported improved sleep quality and reduced morning anxiety.
        </Text>
      </Disclosure>
    </YStack>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <YStack maxWidth={440} gap="$4" padding="$4">
      <Card padding="md">
        <Disclosure label="Overview" tone="juniper" defaultOpen>
          <Text fontFamily="$body" fontSize="$sm" color="color">
            Standard disclosure with juniper accent tone and default expanded state.
          </Text>
        </Disclosure>
      </Card>

      <Card padding="md">
        <Disclosure label="Divided disclosure" count={5} divided>
          <Text fontFamily="$body" fontSize="$sm" color="color">
            This section has a divided top border separating it from card content above.
          </Text>
        </Disclosure>
      </Card>
    </YStack>
  ),
}
