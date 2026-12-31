import { View,XStack,isWeb } from 'tamagui'
export interface PageDotsProps { count:number; index:number; label?:string }
/** Read-only position indicator, not a navigation control. */
export function PageDots({count,index,label='Part'}:PageDotsProps){
 if(!Number.isInteger(count)||count<2||count>50||!Number.isInteger(index)||index<0||index>=count)return null
 const value=label+' '+(index+1)+' of '+count
 return <XStack alignItems="center" justifyContent="center" gap={6} {...(isWeb?{role:'img' as const,'aria-label':value}:{accessible:true,accessibilityRole:'image' as const,accessibilityLabel:value})}>
 {Array.from({length:count},(_,i)=><View key={i} aria-hidden height={6} width={i===index?16:6} borderRadius="$pill" backgroundColor={i===index?'juniper':'pageDotsInactive'}/>)}
 </XStack>
}
