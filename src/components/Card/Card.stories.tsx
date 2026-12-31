import type { Meta, StoryObj } from '@storybook/react'
import { Text, YStack } from 'tamagui'
import { Card } from './Card'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  args: {
    variant: 'default',
    padding: 'md',
    interactive: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'hero'] },
    appearance:{control:'select',options:['legacy','patient','therapist','backoffice']},
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg','compact'] },
    interactive: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <Text fontFamily="$heading" fontSize="$lg" color="colorHeading">
        Today&apos;s practice
      </Text>
      <Text fontFamily="$body" fontSize="$sm" color="color" marginTop="$2">
        Two minutes of paced breathing before your next session.
      </Text>
    </Card>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <YStack gap="$4" maxWidth={420}>
      <Card padding="sm">
        <Text fontFamily="$body" fontSize="$sm" color="color">
          Default card — sm padding
        </Text>
      </Card>
      <Card padding="md">
        <Text fontFamily="$body" fontSize="$sm" color="color">
          Default card — md padding
        </Text>
      </Card>
      <Card padding="lg">
        <Text fontFamily="$body" fontSize="$sm" color="color">
          Default card — lg padding
        </Text>
      </Card>
      <Card padding="md" interactive>
        <Text fontFamily="$body" fontSize="$sm" color="color">
          Interactive card — hover to shift border to Mist Sage
        </Text>
      </Card>
      <Card variant="hero" padding="lg">
        <Text fontFamily="$heading" fontSize="$lg" color="onJuniper">
          Hero card
        </Text>
        <Text fontFamily="$body" fontSize="$sm" color="onJuniper" marginTop="$2">
          Deep Juniper spotlight surface for primary dashboard headers.
        </Text>
      </Card>
    </YStack>
  ),
}

export const Contexts:Story={render:()=> <YStack gap="$3"><Card appearance="patient"><Text>Patient card</Text></Card><Card appearance="therapist"><Text>Therapist card</Text></Card><Card appearance="backoffice"><Text>Back-office panel</Text></Card></YStack>}
