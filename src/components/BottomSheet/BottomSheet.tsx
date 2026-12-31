import { useId, type ReactNode } from 'react'
import { Sheet, Text, View, XStack, YStack, styled, isWeb, useTheme } from 'tamagui'
import { Icon } from '../Icon'

export type BottomSheetSize = 'auto' | 'tall'
export interface BottomSheetProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  description?: ReactNode
  size?: BottomSheetSize
  draggable?: boolean
  padded?: boolean
  /** Accessible name for bare sheets or custom heading nodes. */
  accessibilityLabel?: string
  children: ReactNode
}
const Close = styled(View, { name: 'BottomSheetClose', render: 'button', borderWidth: 0,
  backgroundColor: 'transparent hover:backgroundApp', padding: '$1', borderRadius: '$sm',
  cursor: 'pointer', outlineWidth: 'focus-visible:2px', outlineStyle: 'focus-visible:solid',
  outlineColor: 'focus-visible:borderColor' })
export function BottomSheet({ open, onClose, title, description, size = 'auto', draggable = true,
  padded = true, accessibilityLabel, children }: BottomSheetProps) {
  const titleId=useId();const theme=useTheme()
  const name = accessibilityLabel ?? (typeof title === 'string' ? title : 'Details')
  return <Sheet modal open={open} onOpenChange={(next: boolean) => { if (!next) onClose() }}
    snapPointsMode={size === 'tall' ? 'percent' : 'fit'} snapPoints={size === 'tall' ? [82] : ['fit']}
    disableDrag={!draggable} dismissOnSnapToBottom={draggable} dismissOnOverlayPress
    aria-label={name} aria-labelledby={title ? titleId : undefined} moveOnKeyboardChange zIndex={200}>
    <Sheet.Overlay backgroundColor="sheetScrim" zIndex={199} {...(isWeb?{style:{backdropFilter:"blur(4px)"}} as Record<string,unknown>:{})} />
    <Sheet.Container backgroundColor="background" borderTopLeftRadius={24} borderTopRightRadius={24}
      maxHeight={size === 'auto' ? '85%' : undefined} overflow="hidden" {...(isWeb?{style:{boxShadow:'0 -8px 30px '+theme.overlayShadow.val}} as Record<string,unknown>:{})}>
      {draggable ? <Sheet.Handle width={48} height={6} backgroundColor="backgroundApp" borderRadius="$pill"
        alignSelf="center" marginTop="$3" marginBottom="$1" aria-hidden /> : null}
      {title ? <YStack paddingHorizontal="$5" paddingTop="$2" paddingBottom="$3">
        <XStack alignItems="flex-start" justifyContent="space-between" gap="$3">
          <View flex={1} id={titleId}>{typeof title === 'string' ? <Text fontFamily="heading" fontSize="$lg" color="colorHeading">{title}</Text> : title}</View>
          <Close role="button" aria-label="Close" {...(isWeb ? {type:'button'} as Record<string,unknown> : {accessibilityRole:'button' as const})} onPress={onClose}><Icon name="x" size="md" color="colorMuted"/></Close>
        </XStack>
        {description ? <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="colorMuted" marginTop="$1">{description}</Text> : null}
      </YStack> : !draggable ? <XStack justifyContent="flex-end" padding="$2">
          <Close role="button" aria-label="Close" {...(isWeb ? {type:'button'} as Record<string,unknown> : {accessibilityRole:'button' as const})} onPress={onClose}><Icon name="x" size="md" color="colorMuted"/></Close>
        </XStack> : null}
      <Sheet.ScrollView flex={size === 'tall' ? 1 : undefined} minHeight={0} paddingHorizontal={padded ? '$5' : 0} paddingBottom={padded ? '$8' : 0}>
        {children}
      </Sheet.ScrollView>
    </Sheet.Container>
  </Sheet>
}
