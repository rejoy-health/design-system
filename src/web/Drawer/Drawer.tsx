import { useEffect, type ReactNode } from 'react'
import { Text, View, XStack, YStack, styled } from 'tamagui'
import { Icon, type IconName } from '../../components/Icon'

const CloseButton = styled(View, {
  name: 'DrawerClose',
  render: 'button',
  padding: 6,
  borderRadius: '$sm',
  borderWidth: 0,
  backgroundColor: 'transparent hover:backgroundApp',
  cursor: 'pointer',
})

export interface DrawerProps {
  open: boolean
  title: string
  icon?: IconName
  onClose: () => void
  children: ReactNode
}

export function Drawer({ open, title, icon, onClose, children }: DrawerProps) {
  useEffect(() => {
    if (!open) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <View
      position="fixed"
      top={0}
      right={0}
      bottom={0}
      left={0}
      zIndex={200}
      flexDirection="row"
      justifyContent="flex-end"
    >
      <View
        position="fixed"
        top={0}
        right={0}
        bottom={0}
        left={0}
        backgroundColor="scrim"
        aria-hidden={true}
        onPress={onClose}
      />
      <YStack
        role="dialog"
        aria-modal={true}
        aria-label={title}
        width="100%"
        maxWidth={384}
        height="100%"
        backgroundColor="backgroundApp"
        borderLeftWidth={1}
        borderLeftColor="borderColorSubtle"
        zIndex={200}
      >
        <XStack
          alignItems="center"
          justifyContent="space-between"
          gap="$4"
          paddingHorizontal="$6"
          paddingVertical="$4"
          backgroundColor="background"
          borderBottomWidth={1}
          borderBottomColor="borderColorSubtle"
        >
          <XStack alignItems="center" gap="$2">
            {icon ? <Icon name={icon} size="sm" color="colorHeading" /> : null}
            <Text
              fontFamily="heading"
              fontSize="$sm"
              lineHeight="$sm"
              fontWeight="500"
              color="$colorHeading"
            >
              {title}
            </Text>
          </XStack>
          <CloseButton aria-label="Close drawer" onPress={onClose}>
            <Icon name="x" size="sm" color="colorMuted" />
          </CloseButton>
        </XStack>

        <YStack flex={1} overflow="scroll" padding="$6" gap="$5">
          {children}
        </YStack>
      </YStack>
    </View>
  )
}

export interface KeyValueItem {
  label: string
  value: ReactNode
}

export interface KeyValueListProps {
  items: readonly KeyValueItem[]
}

export function KeyValueList({ items }: KeyValueListProps) {
  return (
    <YStack gap="$2">
      {items.map((item) => (
        <XStack key={item.label} alignItems="flex-start" justifyContent="space-between" gap="$3">
          <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="$colorMuted" flexShrink={0}>
            {item.label}
          </Text>
          {typeof item.value === 'string' || typeof item.value === 'number' ? (
            <Text
              fontFamily="$body"
              fontSize="$xs"
              lineHeight="$xs"
              color="$color"
              textAlign="right"
              flexShrink={1}
              style={{ wordBreak: 'break-all' }}
            >
              {item.value}
            </Text>
          ) : (
            <View flexShrink={1}>{item.value}</View>
          )}
        </XStack>
      ))}
    </YStack>
  )
}
