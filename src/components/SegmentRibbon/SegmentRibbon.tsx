import { View,Text,XStack } from 'tamagui'
import type { SemanticColorToken } from '../../themes'
export interface SegmentRibbonProps { parts:readonly (SemanticColorToken|null)[]; ariaLabel?:string }
export interface SegmentLegendItem { label:string; color:SemanticColorToken }
export interface SegmentLegendProps { items:readonly SegmentLegendItem[] }
export function SegmentRibbon({parts,ariaLabel}:SegmentRibbonProps){return <XStack height={10} gap={2} role={ariaLabel?'img':undefined} aria-label={ariaLabel} aria-hidden={ariaLabel?undefined:true}>
 {parts.map((part,i)=><View key={i} flex={1} borderRadius="$pill" backgroundColor={part??'transparent'} borderWidth={part?0:1} borderStyle={part?'solid':'dashed'} borderColor="ribbonPending"/>)}
 </XStack>}
export function SegmentLegend({items}:SegmentLegendProps){return <XStack alignItems="center" justifyContent="space-between" gap="$2" flexWrap="wrap">{items.map((item,i)=><XStack key={i} alignItems="center" gap="$1"><View width={8} height={8} borderRadius="$pill" backgroundColor={item.color} aria-hidden/><Text fontFamily="$body" fontSize={10} color="colorMuted">{item.label}</Text></XStack>)}</XStack>}
