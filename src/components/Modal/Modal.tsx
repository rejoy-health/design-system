import type { ReactNode } from 'react'
import {
  Adapt,
  Dialog,
  Sheet,
  ScrollView,
  Text,
  View,
  XStack,
  YStack,
  styled,
  isWeb,
  useTheme,
} from 'tamagui'
import { Icon } from '../Icon'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

const MODAL_MAX_WIDTH: Record<ModalSize, number | "95%"> = {
  sm: 384,
  md: 448,
  lg: 560,
  xl: 576,
  full: "95%",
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
  closeOnOutsideClick?: boolean
  closeOnEsc?: boolean
  scrollable?: boolean
  footer?: ReactNode
}

export function Modal({
  open = true,
  onClose,
  title,
  subtitle,
  size = 'md',
  closeOnOutsideClick = true,
  closeOnEsc = true,
  scrollable = false,
  footer,
  children,
}: ModalProps) {
  const theme=useTheme()
  return (
    <Dialog
      modal
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <Adapt platform="touch">
        <Sheet modal dismissOnSnapToBottom dismissOnOverlayPress={closeOnOutsideClick} zIndex={200}>
          <Sheet.Overlay backgroundColor="modalScrim" zIndex={199} />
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
          backgroundColor="modalScrim"
          {...(isWeb?{style:{backdropFilter:"blur(4px)"}} as Record<string,unknown>:{})}
        />
        <Dialog.Content
          key="modal-content"
          elevate
          {...(isWeb?{style:{boxShadow:"0 8px 24px "+theme.overlayShadow.val}} as Record<string,unknown>:{})}
          width={size === "full" ? "95%" : "92%"}
          maxHeight={size === "full" || scrollable ? "90%" : undefined}
          onEscapeKeyDown={(event) => { if (!closeOnEsc) event.cancel() }}
          onPointerDownOutside={(event) => { if (!closeOnOutsideClick) event.cancel() }}
          maxWidth={MODAL_MAX_WIDTH[size]}
          backgroundColor="backgroundApp"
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
                  fontFamily="heading"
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
                {...({ type: "button" } as Record<string, unknown>)}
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

          {scrollable ? <ScrollView>{children}</ScrollView> : <View>{children}</View>}
          {footer ? <View>{footer}</View> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  )
}
