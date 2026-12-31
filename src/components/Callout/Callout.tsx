import type {ReactNode} from 'react'
import {View,Text,XStack,isWeb} from 'tamagui'
import {Icon,type IconName} from '../Icon'
export type CalloutTone='calm'|'warm'|'urgent'
export interface CalloutProps {tone?:CalloutTone;icon?:IconName|null;children:ReactNode;announce?:boolean}
export function Callout({tone='calm',icon,children,announce=false}:CalloutProps){
 const bg=tone==='urgent'?'coralSoft':tone==='warm'?'calloutWarm':'calloutCalm'
 const border=tone==='urgent'?'calloutUrgentBorder':tone==='warm'?'calloutWarmBorder':'backgroundApp'
 return <XStack gap={10} padding="$4" alignItems="flex-start" borderWidth={1} borderRadius="$lg" backgroundColor={bg} borderColor={border} {...(announce?(isWeb?{role:tone==='urgent'?'alert' as const:'status' as const}:{accessibilityLiveRegion:tone==='urgent'?'assertive' as const:'polite' as const}):{})}>
 {icon?<View flexShrink={0} paddingTop={2} aria-hidden><Icon name={icon} size="sm" color={tone==='urgent'?'coral':'mistSage'}/></View>:null}
 <View flex={1} minWidth={0}>{typeof children==='string'||typeof children==='number'?<Text fontFamily="$body" fontSize={13} lineHeight="$md" color="colorHeading">{children}</Text>:children}</View>
 </XStack>
}
