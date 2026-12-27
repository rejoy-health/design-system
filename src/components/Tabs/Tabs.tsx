import { Text, View, styled, type GetProps } from 'tamagui'
import { Badge } from '../Badge'
import { Icon, type IconName } from '../Icon'

export type TabsVariant = 'pill' | 'underline'

export interface TabOption<T extends string = string> {
  id: T
  label: string
  icon?: IconName
  count?: number | string
}

const TabBar = styled(View, {
  name: 'TabsBar',
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'center',
  borderBottomWidth: 1,
  borderBottomColor: 'borderColorSubtle',

  variants: {
    variant: {
      pill: {
        gap: '$2',
        paddingBottom: '$3',
      },
      underline: {
        gap: '$1',
        paddingBottom: 0,
      },
    },
  } as const,

  defaultVariants: {
    variant: 'pill',
  },
})

const PillTabItem = styled(View, {
  name: 'TabsPillItem',
  render: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '$2',
  paddingHorizontal: 14,
  paddingVertical: '$2',
  borderRadius: '$md',
  cursor: 'pointer',
  transition: 'quick',
  borderWidth: 0,

  variants: {
    active: {
      true: {
        backgroundColor: 'juniper',
      },
      false: {
        backgroundColor: 'transparent hover:backgroundHover press:backgroundPress',
      },
    },
  } as const,
})

const UnderlineTabItem = styled(View, {
  name: 'TabsUnderlineItem',
  render: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '$2',
  paddingHorizontal: '$4',
  paddingVertical: '$3',
  marginBottom: -1,
  cursor: 'pointer',
  transition: 'quick',
  borderWidth: 0,
  borderBottomWidth: 2,
  borderStyle: 'solid',
  backgroundColor: 'transparent',

  variants: {
    active: {
      true: {
        borderBottomColor: 'coral',
      },
      false: {
        borderBottomColor: 'transparent',
      },
    },
  } as const,
})

const TabLabel = styled(Text, {
  name: 'TabsLabel',
  fontFamily: '$body',
  fontSize: '$sm',
  lineHeight: '$sm',
  fontWeight: '500',
  userSelect: 'none',

  variants: {
    tone: {
      pillActive: { color: 'onJuniper' },
      pillInactive: { color: 'colorHeading' },
      underlineActive: { color: 'colorHeading' },
      underlineInactive: { color: 'colorMuted hover:colorHeading' },
    },
  } as const,
})

type TabBarProps = GetProps<typeof TabBar>

export interface TabsProps<T extends string = string>
  extends Omit<TabBarProps, 'children' | 'variant' | 'onChange'> {
  items: readonly TabOption<T>[]
  value: T
  onChange: (value: T) => void
  variant?: TabsVariant
  ariaLabel?: string
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  variant = 'pill',
  ariaLabel,
  ...rest
}: TabsProps<T>) {
  return (
    <TabBar role="tablist" aria-label={ariaLabel} variant={variant} {...rest}>
      {items.map((item) => {
        const active = item.id === value
        const ItemComponent = variant === 'underline' ? UnderlineTabItem : PillTabItem
        const labelTone =
          variant === 'underline'
            ? active
              ? 'underlineActive'
              : 'underlineInactive'
            : active
              ? 'pillActive'
              : 'pillInactive'
        const iconColor =
          variant === 'pill' && active
            ? 'onJuniper'
            : active
              ? 'colorHeading'
              : 'colorMuted'

        return (
          <ItemComponent
            key={item.id}
            role="tab"
            aria-selected={active}
            active={active}
            onPress={() => onChange(item.id)}
          >
            {item.icon ? <Icon name={item.icon} size="sm" color={iconColor} /> : null}
            <TabLabel tone={labelTone}>{item.label}</TabLabel>
            {item.count !== undefined ? (
              <Badge variant={active ? 'sage' : 'muted'}>{item.count}</Badge>
            ) : null}
          </ItemComponent>
        )
      })}
    </TabBar>
  )
}
