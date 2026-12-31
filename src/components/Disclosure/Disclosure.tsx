import { useState, useId, type ReactNode } from 'react'
import { Text, View, YStack, styled, isWeb } from 'tamagui'
import { Icon } from '../Icon'

export type DisclosureTone = 'sage' | 'juniper' | 'coral' | 'muted'

const TONE_COLOR: Record<DisclosureTone, string> = {
  sage: 'mistSage',
  juniper: 'juniper',
  coral: 'coral',
  muted: 'colorMuted',
}

export interface DisclosureProps {
  label: ReactNode
  /** Label tone — 'juniper' for a trigger that reads as an action. Defaults to 'sage'. */
  tone?: DisclosureTone
  /** Optional count appended to the label, e.g. "(3)". */
  count?: number
  /** Quiet line under the label, for disclosures that need explaining. */
  description?: ReactNode
  defaultOpen?: boolean
  /** Controlled mode — pass alongside onOpenChange. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Adds a top border, for a disclosure that closes out a card. */
  divided?: boolean
  children: ReactNode
}

const TriggerButton = styled(View, {
  name: 'DisclosureTrigger',
  render: 'button',
  role: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '$2',
  width: '100%',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  borderWidth: 0,
  padding: 0,
  outlineColor: 'focus-visible:borderColor',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:2px',
  outlineOffset: 'focus-visible:2px',
})

const ChevronHolder = styled(View, {
  name: 'DisclosureChevron',
  width: 16,
  height: 16,
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'quick',
  variants: {
    open: {
      true: {
        rotate: '180deg',
      },
    },
  } as const,
})

export function Disclosure({
  label,
  tone = 'sage',
  count,
  description,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  divided = false,
  children,
}: DisclosureProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen

  const panelId = useId()

  const handleToggle = () => {
    const next = !isOpen
    if (!isControlled) {
      setUncontrolledOpen(next)
    }
    onOpenChange?.(next)
  }

  const labelColor = TONE_COLOR[tone] ?? 'mistSage'

  return (
    <YStack
      width="100%"
      borderTopWidth={divided ? 1 : 0}
      borderTopColor="backgroundApp"
      paddingTop={divided ? '$3' : 0}
    >
      <TriggerButton
        aria-expanded={isOpen}
        aria-controls={panelId}
        onPress={handleToggle}
        {...(isWeb
          ? ({ type: 'button' } as Record<string, unknown>)
          : {
              accessible: true,
              accessibilityRole: 'button' as const,
              accessibilityState: { expanded: isOpen },
            })}
      >
        <YStack flex={1} alignItems="flex-start">
          <Text
            fontFamily="$body"
            fontSize={10}
            lineHeight="$xs"
            fontWeight="700"
            textTransform="uppercase"
            letterSpacing={0.5}
            color={labelColor}
          >
            {label}
            {typeof count === 'number' ? ` (${count})` : ''}
          </Text>
          {description ? (
            <Text
              fontFamily="$body"
              fontSize={11}
              lineHeight="$xs"
              color="colorMuted"
              marginTop={2}
            >
              {description}
            </Text>
          ) : null}
        </YStack>

        <ChevronHolder open={isOpen} aria-hidden={true}>
          <Icon name="chevron-down" size="xs" color="colorMuted" />
        </ChevronHolder>
      </TriggerButton>

      {isOpen ? (
        <YStack id={panelId} paddingTop="$3" width="100%">
          {children}
        </YStack>
      ) : null}
    </YStack>
  )
}
