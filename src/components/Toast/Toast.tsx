import { useEffect,useRef } from 'react'
import { Text,View,XStack,styled,isWeb } from 'tamagui'
import { Icon } from '../Icon'
export interface ToastProps { message:string|null; onDismiss:()=>void; durationMs?:number|null }
/** Presenter only; application decides screen position and message ownership. */
const Dismiss=styled(View,{name:'ToastDismiss',render:'button',borderWidth:0,backgroundColor:'transparent',padding:'$1',borderRadius:'$sm',cursor:'pointer',outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid',outlineColor:'focus-visible:borderColor'})
export function Toast({message,onDismiss,durationMs=5000}:ToastProps){
 const dismissRef=useRef(onDismiss);useEffect(()=>{dismissRef.current=onDismiss},[onDismiss])
 useEffect(()=>{if(!message||durationMs===null||durationMs<=0)return;const id=setTimeout(()=>dismissRef.current(),durationMs);return()=>clearTimeout(id)},[message,durationMs])
 if(!message)return null
 return <XStack role="status" {...(isWeb?{'aria-live':'polite' as const}:{accessibilityLiveRegion:'polite' as const})} alignItems="center" gap="$3" paddingHorizontal="$4" paddingVertical="$3" borderWidth={1} borderColor="mistSage" borderRadius="$md" backgroundColor="background" maxWidth={520}>
  <View width={24} height={24} borderRadius="$pill" backgroundColor="toastIconBg" aria-hidden alignItems="center" justifyContent="center"><Icon name="check" size="xs" color="juniper"/></View>
  <Text fontFamily="$body" fontSize="$md" color="color" flex={1}>{message}</Text>
  <Dismiss role="button" aria-label="Dismiss notification" {...(isWeb?{type:'button'} as Record<string,unknown>:{accessibilityRole:'button' as const})} onPress={onDismiss}><Icon name="x" size="sm" color="colorMuted"/></Dismiss>
 </XStack>
}
