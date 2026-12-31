import { useState, useId, type ReactNode } from 'react'
import { Text, View, YStack, styled, isWeb } from 'tamagui'
import { Icon } from '../Icon'

export interface ReadMoreProps {
  /** Link text while collapsed. Defaults to 'Read more'. */
  label?: string
  /** Link text while expanded. Defaults to 'Show less'. */
  lessLabel?: string
  children: ReactNode
}

const TriggerButton = styled(View, {
  name: 'ReadMoreTrigger',
  render: 'button',
  role: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: 4,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  borderWidth: 0,
  padding: 0,
  borderRadius: '$sm',
  outlineColor: 'focus-visible:borderColor',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:2px',
  outlineOffset: 'focus-visible:2px',
})

const ReadMoreLink = styled(Text, {
  name: 'ReadMoreLink',
  fontFamily: '$body',
  fontSize: 13,
  lineHeight: '$xs',
  fontWeight: '500',
  color: 'juniper hover:coral',
})

const ChevronHolder = styled(View, {
  name: 'ReadMoreChevron',
  width: 14,
  height: 14,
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

export function ReadMore({
  label = 'Read more',
  lessLabel = 'Show less',
  children,
}: ReadMoreProps) {
  const [open, setOpen] = useState(false)
  const contentId = useId()

  return (
    <YStack width="100%" alignItems="flex-start">
      <TriggerButton
        aria-expanded={open}
        aria-controls={contentId}
        onPress={() => setOpen((prev) => !prev)}
        {...(isWeb
          ? ({ type: 'button' } as Record<string, unknown>)
          : {
              accessible: true,
              accessibilityRole: 'button' as const,
              accessibilityState: { expanded: open },
            })}
      >
        <ReadMoreLink>
          {open ? lessLabel : label}
        </ReadMoreLink>
        <ChevronHolder open={open} aria-hidden={true}>
          <Icon name="chevron-down" size="xs" color="juniper" />
        </ChevronHolder>
      </TriggerButton>

      {open ? (
        <YStack
          id={contentId}
          paddingTop="$2"
          width="100%"
        >
          <Text
            fontFamily="$body"
            fontSize={13}
            lineHeight="$md"
            color="colorMuted"
          >
            {children}
          </Text>
        </YStack>
      ) : null}
    </YStack>
  )
}
