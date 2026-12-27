import type { ReactNode } from 'react'
import {
  Adapt,
  Dialog,
  Sheet,
  Text,
  View,
  XStack,
  YStack,
  styled,
} from 'tamagui'
import { Icon } from '../Icon'

export type ModalSize = 'sm' | 'md' | 'lg'

const MODAL_MAX_WIDTH: Record<ModalSize, number> = {
  sm: 384,
  md: 448,
  lg: 560,
}

const CloseButton = styled(View, {
  name: 'ModalClose',
  render: 'button',
  padding: '$1',
  borderRadius: '$sm',
  cursor: 'pointer',
  borderWidth: 0,
  backgroundColor: 'transparent hover:backgroundApp',
  transition: 'quick',
})

export interface ModalProps {
  /** Whether the modal is visible. Defaults to true so conditional mounting also works. */
  open?: boolean
  onClose: () => void
  title: string
  subtitle?: string
  size?: ModalSize
  children: ReactNode
}

export function Modal({
  open = true,
  onClose,
  title,
  subtitle,
  size = 'md',
  children,
}: ModalProps) {
  return (
    <Dialog
      modal
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <Adapt platform="touch">
        <Sheet modal dismissOnSnapToBottom zIndex={200}>
          <Sheet.Overlay backgroundColor="scrim" />
          <Sheet.Handle backgroundColor="borderColorSubtle" />
          <Sheet.Container
            backgroundColor="background"
            borderTopLeftRadius="$lg"
            borderTopRightRadius="$lg"
            padding="$6"
          >
            <Adapt.Contents />
          </Sheet.Container>
        </Sheet>
      </Adapt>

      <Dialog.Portal>
        <Dialog.Overlay
          key="modal-overlay"
          backgroundColor="scrim"
          onPress={onClose}
        />
        <Dialog.Content
          key="modal-content"
          elevate
          width="92%"
          maxWidth={MODAL_MAX_WIDTH[size]}
          backgroundColor="background"
          borderRadius="$lg"
          borderWidth={1}
          borderColor="borderColorSubtle"
          padding="$6"
          gap="$4"
        >
          <YStack gap="$1">
            <XStack alignItems="center" justifyContent="space-between" gap="$4">
              <Dialog.Title asChild>
                <Text
                  fontFamily="$heading"
                  fontSize="$xl"
                  lineHeight="$xl"
                  color="colorHeading"
                  flex={1}
                >
                  {title}
                </Text>
              </Dialog.Title>
              <CloseButton
                role="button"
                aria-label="Close"
                onPress={onClose}
              >
                <Icon name="x" size="sm" color="colorMuted" />
              </CloseButton>
            </XStack>

            {subtitle ? (
              <Dialog.Description asChild>
                <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="colorMuted">
                  {subtitle}
                </Text>
              </Dialog.Description>
            ) : null}
          </YStack>

          <View>{children}</View>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  )
}
