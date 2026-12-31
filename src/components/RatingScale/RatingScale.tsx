import { RadioGroup,Text,View,XStack,YStack,styled,isWeb } from 'tamagui'
export type RatingValue=number|null
export interface RatingScaleProps { name:string; legend:string; legendHidden?:boolean; value:RatingValue; onChange:(value:RatingValue)=>void; lowLabel?:string; highLabel?:string; previous?:RatingValue; previousLabel?:string; disabled?:boolean }
const VALUES=Array.from({length:11},(_,i)=>i)
const Clear=styled(View,{name:'RatingClear',render:'button',padding:0,borderWidth:0,backgroundColor:'transparent',cursor:'pointer',
 outlineColor:'focus-visible:borderColor',outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid'})
export function RatingScale({name,legend,legendHidden,value,onChange,lowLabel='Not at all',highLabel='Completely',previous,previousLabel='Earlier',disabled=false}:RatingScaleProps) {
 return <YStack width="100%" minWidth={0} gap={6}>
  {!legendHidden?<Text fontFamily="$body" fontWeight="500" fontSize={15} color="juniper" marginBottom={2}>{legend}</Text>:null}
  <RadioGroup name={name} aria-label={legend} value={value===null?'':String(value)} orientation="horizontal" disabled={disabled} flexDirection="row" gap="$1" onValueChange={v=>{const n=Number(v);if(VALUES.includes(n)&&v!=='')onChange(n)}}>
   {VALUES.map(n=>{const on=value===n;return <RadioGroup.Item key={n} value={String(n)} aria-label={n===0?'0, '+lowLabel:n===10?'10, '+highLabel:String(n)}
    flex={1} minWidth={0} width="auto" height={44} borderRadius="$md" borderWidth={1} borderColor={on?'juniper':'backgroundApp'} backgroundColor={on?'juniper':'background'}
    alignItems="center" justifyContent="center" outlineWidth="focus-visible:2px" outlineColor="focus-visible:borderColor" outlineStyle="focus-visible:solid">
    <Text fontFamily="$body" fontSize="$md" fontWeight="500" color={on?'onJuniper':'juniper'}>{n}</Text>
   </RadioGroup.Item>})}
  </RadioGroup>
  <XStack justifyContent="space-between"><Text fontFamily="$body" fontSize="$xs" color="colorMuted">{lowLabel}</Text><Text fontFamily="$body" fontSize="$xs" color="colorMuted">{highLabel}</Text></XStack>
  <XStack flexWrap="wrap" minHeight={20} alignItems="center" gap="$3" aria-live="polite">
   {value===null?<Text fontFamily="$body" fontSize="$sm" color="colorMuted">Not rated</Text>:<>
    {previous!==undefined?<Text fontFamily="$body" fontSize="$sm" color="colorMuted">{previousLabel}: {previous===null?'not rated':previous}</Text>:null}
    <Clear role="button" aria-label="Clear" aria-disabled={disabled||undefined} {...(isWeb?{type:'button',disabled} as Record<string,unknown>:{accessibilityRole:'button' as const,accessibilityState:{disabled}})} onPress={()=>{if(!disabled)onChange(null)}}><Text fontFamily="$body" fontSize="$sm" color="juniper" textDecorationLine="underline">Clear</Text></Clear>
   </>}
  </XStack>
 </YStack>
}
