import { View, XStack, YStack } from 'tamagui'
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

export const ScreenHeaders: Story = {
  render: () => (
    <YStack gap="$4" width="100%" maxWidth={390} backgroundColor="backgroundApp">
      <PageHeader title="Help & settings" screen={{ align: 'left' }} onBack={() => {}} />
      <PageHeader title="Review your notes" screen={{}} onBack={() => {}} />
      <PageHeader
        title="Pick avatar"
        screen={{
          tone: 'bare',
          content: (
            <XStack role="group" aria-label="Step 2 of 2" gap="$2">
              <View width={32} height={6} borderRadius="$pill" backgroundColor="coral" />
              <View width={32} height={6} borderRadius="$pill" backgroundColor="coral" />
            </XStack>
          ),
        }}
        onBack={() => {}}
        actions={<Button variant="tertiary" size="md" minHeight={40} paddingVertical="$2">Skip</Button>}
      />
      <PageHeader title="Live session" screen={{ tone: 'live' }} onBack={() => {}} />
      <PageHeader title="Step 2 of 4" screen={{ align: 'left' }} />
    </YStack>
  ),
}
