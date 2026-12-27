import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Text, XStack, YStack } from 'tamagui'
import { Button } from '../Button'
import { Modal } from './Modal'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
}

export default meta
type Story = StoryObj<typeof Modal>

function ModalDemo() {
  const [open, setOpen] = useState(false)

  return (
    <YStack gap="$4">
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open modal
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Invite team member"
        subtitle="They will receive an email with a sign-in link."
      >
        <YStack gap="$4">
          <Text fontFamily="$body" fontSize="$sm" color="color">
            Modal content renders inside a centered dialog on desktop and a bottom sheet on mobile.
          </Text>
          <XStack justifyContent="flex-end" gap="$2">
            <Button variant="quiet" onPress={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onPress={() => setOpen(false)}>
              Send invite
            </Button>
          </XStack>
        </YStack>
      </Modal>
    </YStack>
  )
}

export const Default: Story = {
  render: () => <ModalDemo />,
}
