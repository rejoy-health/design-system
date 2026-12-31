import { Children, cloneElement, isValidElement, type ReactNode } from 'react'
import { View, XStack, YStack, isWeb } from 'tamagui'
import { Eyebrow } from '../Eyebrow'
import type { SemanticColorToken } from '../../themes'

export const FEED_ROW_EASE = [0.23, 1, 0.32, 1] as const
export const FEED_ROW_DURATION_MS = 210

/** Framework-neutral descriptor; consumer supplies system reduced-motion preference. */
export function getFeedRowMotion(reduceMotion = true) {
  return { initial: reduceMotion ? false as const : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 }, exit: reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 },
    durationMs: reduceMotion ? 0 : FEED_ROW_DURATION_MS, ease: FEED_ROW_EASE }
}

export interface FeedListProps { children: ReactNode; as?: 'ul' | 'ol'; inset?: boolean }
export interface FeedItemProps { children: ReactNode; emphasis?: boolean; rowIndex?: number }
export function FeedList({ children, as = 'ul', inset = false }: FeedListProps) {
  return <YStack render={isWeb ? as : undefined} role="list" margin={0} padding={0}
    marginHorizontal={inset ? -8 : 0} {...(isWeb ? { listStyleType: 'none' } : {})}>
    {Children.toArray(children).map((child, i) => isValidElement<FeedItemProps>(child) && child.type === FeedItem
      ? cloneElement(child, { rowIndex: i }) : child)}
  </YStack>
}

export function FeedItem({ children, emphasis = false, rowIndex = 0 }: FeedItemProps) {
  return <View render={isWeb ? 'li' : undefined} role="listitem" borderRadius="$md" padding="$3"
    backgroundColor={emphasis ? 'feedEmphasis' : rowIndex % 2 === 0 ? 'backgroundApp' : 'background'}>
    {children}
  </View>
}

export interface FeedItemLabelProps { children: ReactNode; dotColor?: SemanticColorToken }
export function FeedItemLabel({ children, dotColor = 'colorMuted' }: FeedItemLabelProps) {
  return <XStack alignItems="center" gap={6} minWidth={0}>
    <View width={8} height={8} borderRadius="$pill" flexShrink={0} backgroundColor={dotColor} aria-hidden />
    <View minWidth={0} flexShrink={1}><Eyebrow as="span" tone="muted">{children}</Eyebrow></View>
  </XStack>
}

export interface FeedGroupProps { label: ReactNode; children: ReactNode }
export function FeedGroup({ label, children }: FeedGroupProps) {
  return <YStack render={isWeb ? 'section' : undefined} marginBottom="$5">
    <XStack alignItems="center" gap="$2" marginBottom="$2">
      <Eyebrow as="span" tone="juniper">{label}</Eyebrow>
      <View flex={1} height={1} backgroundColor="borderColorSubtle" aria-hidden />
    </XStack>
    {children}
  </YStack>
}
