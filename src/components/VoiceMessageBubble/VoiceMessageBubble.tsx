import {XStack,View,Text,styled,isWeb} from 'tamagui'
import {Icon} from '../Icon'
import {AudioWaveform} from '../AudioWaveform'
export interface VoiceMessageBubbleProps {playing:boolean;duration:string;onTogglePlay?:()=>void;reduceMotion?:boolean;playLabel?:string;pauseLabel?:string}
const Control=styled(View,{name:'VoiceMessageControl',render:'button',alignItems:'center',justifyContent:'center',width:44,height:44,borderWidth:0,backgroundColor:'transparent',borderRadius:'$pill',flexShrink:0,opacity:1,cursor:'pointer',outlineColor:'focus-visible:onJuniper',outlineStyle:'focus-visible:solid',outlineWidth:'focus-visible:2px'})
/** Playback presentation; caller provides state, duration, and optional action. */
export function VoiceMessageBubble({playing,duration,onTogglePlay,reduceMotion=false,playLabel='Play voice message',pauseLabel='Pause voice message'}:VoiceMessageBubbleProps){
 const disabled=!onTogglePlay,label=playing?pauseLabel:playLabel
 return <XStack alignItems="center" padding="$3" gap="$3" width={200} maxWidth="100%" alignSelf="flex-start" borderRadius="$lg" borderTopRightRadius={4} backgroundColor="juniper">
 <Control aria-label={label} aria-pressed={playing} aria-disabled={disabled||undefined} opacity={disabled?.6:1} onPress={()=>onTogglePlay?.()} {...(isWeb?{type:'button',disabled} as Record<string,unknown>:{accessible:true,accessibilityRole:'button' as const,accessibilityLabel:label,accessibilityState:{disabled,selected:playing}})}>
 <View aria-hidden width={32} height={32} borderRadius="$pill" backgroundColor="voiceControlBg" alignItems="center" justifyContent="center"><Icon name={playing?'pause':'play'} size="sm" color="onJuniper"/></View></Control>
 <View width={76} flexShrink={0}><AudioWaveform playing={playing} color="onJuniper" reduceMotion={reduceMotion}/></View>
 <Text fontFamily="$body" fontSize="$xs" color="onJuniper" opacity={.7} flexShrink={0}>{duration}</Text></XStack>
}
