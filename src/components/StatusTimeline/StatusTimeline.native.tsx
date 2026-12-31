import {View,YStack,XStack,Text} from 'tamagui'
import {Icon} from '../Icon'
import {stateLabel,type StatusTimelineProps} from './StatusTimeline.types'
export type {StatusTimelineProps,TimelineStep,TimelineState} from './StatusTimeline.types'
export function StatusTimeline({steps,label='Progress'}:StatusTimelineProps){
 return <YStack accessibilityLabel={label}>{steps.map((s,i)=>{
 const done=s.state==='done',problem=s.state==='problem',now=s.state==='now',later=s.state==='later'
 return <XStack key={s.id} position="relative" gap="$4" paddingBottom={i<steps.length-1?20:0} accessible accessibilityLabel={s.label+', '+stateLabel[s.state]+(s.detail?', '+s.detail:'')}>
 {i<steps.length-1?<View position="absolute" width={1} top={24} bottom={0} left={11} backgroundColor={done?'juniper':'mistSage'}/>:null}
 <View width={23} height={23} flexShrink={0} borderRadius="$pill" borderWidth={1.5} borderColor={problem?'colorDanger':later?'mistSage':'juniper'} backgroundColor={done?'juniper':'background'} alignItems="center" justifyContent="center">{done?<Icon name="check" size="xs" color="onJuniper"/>:problem?<Icon name="x" size="xs" color="colorDanger"/>:now?<View width={8} height={8} borderRadius="$pill" backgroundColor="juniper"/>:null}</View>
 <YStack minWidth={0} flex={1} paddingTop={1}><Text fontFamily="$body" fontSize="$md" fontWeight={later?'400':'500'} color={later?'colorMuted':'color'}>{s.label}</Text>{s.detail?<Text marginTop={2} fontFamily="$body" fontSize="$sm" color="colorMuted">{s.detail}</Text>:null}</YStack></XStack>})}</YStack>
}
