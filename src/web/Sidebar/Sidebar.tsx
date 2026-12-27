import type { ReactNode } from 'react'
import { Text, View, XStack, YStack, styled } from 'tamagui'
import { Icon, type IconName } from '../../components/Icon'

export interface SidebarNavItem {
  id: string
  label: string
  icon?: IconName | ReactNode
  active?: boolean
  onSelect?: () => void
}

const NavRail = styled(View, {
  name: 'SidebarRail',
  render: 'nav',
  width: 248,
  flexShrink: 0,
  backgroundColor: 'background',
  borderRightWidth: 1,
  borderRightColor: 'borderColorSubtle',
  paddingHorizontal: '$4',
  paddingVertical: '$6',
  justifyContent: 'space-between',
})

const NavButton = styled(View, {
  name: 'SidebarNavItem',
  render: 'button',
  width: '100%',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '$3',
  paddingHorizontal: '$3',
  paddingVertical: '$3',
  borderRadius: '$md',
  borderWidth: 0,
  cursor: 'pointer',
  transition: 'quick',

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

const NavLabel = styled(Text, {
  name: 'SidebarNavLabel',
  flex: 1,
  textAlign: 'left',
  fontFamily: '$body',
  fontSize: '$sm',
  lineHeight: '$sm',
  fontWeight: '500',

  variants: {
    active: {
      true: { color: 'onJuniper' },
      false: { color: 'colorHeading' },
    },
  } as const,
})

const CloseDrawerButton = styled(View, {
  name: 'SidebarClose',
  render: 'button',
  padding: 6,
  borderRadius: '$sm',
  borderWidth: 0,
  backgroundColor: 'transparent hover:backgroundSubtle',
  cursor: 'pointer',
})

export interface SidebarProps {
  /** Top brand/workspace slot (e.g., <Wordmark /> + subtitle). */
  header?: ReactNode
  /** Navigation items. Router-agnostic — use onSelect or renderItem. */
  items: readonly SidebarNavItem[]
  /** Optional wrapper for router links (e.g., react-router-dom <NavLink>). */
  renderItem?: (item: SidebarNavItem, content: ReactNode) => ReactNode
  /** Bottom slot (e.g., user profile, settings, sign out). */
  footer?: ReactNode
  /** Accessible navigation landmark label (default "Primary"). */
  ariaLabel?: string
  /** Optional close handler when rendered inside a mobile drawer. */
  onClose?: () => void
  /** Controls mobile drawer overlay visibility when used as a responsive drawer. */
  mobileOpen?: boolean
  onMobileClose?: () => void
  /** Optional CSS class for responsive visibility (e.g. "hidden lg:flex"). */
  className?: string
}

function renderItemIcon(icon: SidebarNavItem['icon'], active: boolean) {
  if (!icon) return null
  if (typeof icon === 'string') {
    return (
      <Icon
        name={icon as IconName}
        size="sm"
        color={active ? 'onJuniper' : 'colorHeading'}
      />
    )
  }
  return icon
}

function SidebarContent({
  header,
  items,
  renderItem,
  footer,
  onClose,
}: Pick<SidebarProps, 'header' | 'items' | 'renderItem' | 'footer' | 'onClose'>) {
  return (
    <>
      <YStack>
        {header || onClose ? (
          <XStack
            marginBottom="$8"
            paddingHorizontal="$3"
            alignItems="flex-start"
            justifyContent="space-between"
            gap="$2"
          >
            <View flex={1} minWidth={0}>
              {header}
            </View>
            {onClose ? (
              <CloseDrawerButton
                aria-label="Close navigation"
                onPress={onClose}
              >
                <Icon name="x" size="md" color="colorHeading" />
              </CloseDrawerButton>
            ) : null}
          </XStack>
        ) : null}

        <YStack gap="$1">
          {items.map((item) => {
            const active = Boolean(item.active)
            const content = (
              <>
                {renderItemIcon(item.icon, active)}
                <NavLabel active={active}>{item.label}</NavLabel>
              </>
            )

            if (renderItem) {
              return <View key={item.id}>{renderItem(item, content)}</View>
            }

            return (
              <NavButton
                key={item.id}
                active={active}
                aria-current={active ? 'page' : undefined}
                onPress={item.onSelect}
              >
                {content}
              </NavButton>
            )
          })}
        </YStack>
      </YStack>

      {footer ? (
        <YStack
          gap="$2"
          paddingTop="$4"
          borderTopWidth={1}
          borderTopColor="borderColorSubtle"
        >
          {footer}
        </YStack>
      ) : null}
    </>
  )
}

export function Sidebar({
  header,
  items,
  renderItem,
  footer,
  ariaLabel = 'Primary',
  onClose,
  mobileOpen = false,
  onMobileClose,
  className,
}: SidebarProps) {
  return (
    <>
      <NavRail
        aria-label={ariaLabel}
        height="100vh"
        position="sticky"
        top={0}
        overflow="scroll"
        className={className}
      >
        <SidebarContent
          header={header}
          items={items}
          renderItem={renderItem}
          footer={footer}
          onClose={onClose}
        />
      </NavRail>

      {mobileOpen ? (
        <View
          position="fixed"
          top={0}
          right={0}
          bottom={0}
          left={0}
          zIndex={200}
          flexDirection="row"
        >
          <View
            position="fixed"
            top={0}
            right={0}
            bottom={0}
            left={0}
            backgroundColor="scrim"
            aria-hidden={true}
            onPress={onMobileClose}
          />
          <NavRail
            aria-label={ariaLabel}
            height="100%"
            maxWidth="80vw"
            zIndex={200}
          >
            <SidebarContent
              header={header}
              items={items}
              renderItem={renderItem}
              footer={footer}
              onClose={onMobileClose}
            />
          </NavRail>
        </View>
      ) : null}
    </>
  )
}
