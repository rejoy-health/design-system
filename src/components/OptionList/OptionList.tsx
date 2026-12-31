import { RadioGroup, Text, View, XStack, YStack, styled, isWeb } from 'tamagui'
import { Icon } from '../Icon'
export interface ChoiceOption { value:string; label:string; detail?:string; disabled?:boolean }
export interface OptionListProps { options:readonly ChoiceOption[]; value:string; onChange:(value:string)=>void; label:string; disabled?:boolean }
export interface PillChoiceProps { options:readonly string[]; value:string; onChange:(value:string)=>void; label:string; align?:'start'|'center'; disabled?:boolean }
export function OptionList({options,value,onChange,label,disabled=false}:OptionListProps){
 return <RadioGroup aria-label={label} value={value} onValueChange={onChange} disabled={disabled} gap="$2" orientation="vertical">
  {options.map(o=>{const active=o.value===value;return <RadioGroup.Item key={o.value} value={o.value} disabled={o.disabled||disabled}
    aria-label={o.label} width="100%" minHeight={60} height="auto" borderRadius="$lg" borderWidth={1}
    borderColor={active?'juniper':'backgroundApp'} backgroundColor={active?'juniper':'background'}
    paddingHorizontal="$4" paddingVertical="$3" flexDirection="row" alignItems="center" gap="$3"
    outlineColor="focus-visible:borderColor" outlineWidth="focus-visible:2px" outlineStyle="focus-visible:solid">
    <YStack flex={1} minWidth={0} alignItems="flex-start"><Text textAlign="left" fontFamily="$body" fontSize={15} lineHeight="$md" fontWeight="500" color={active?'onJuniper':'juniper'}>{o.label}</Text>
    {o.detail?<Text textAlign="left" fontFamily="$body" fontSize={13} lineHeight="$sm" marginTop={2} color={active?'onJuniperSoft':'colorMuted'}>{o.detail}</Text>:null}</YStack>
    <View aria-hidden width={24} height={24} borderRadius="$pill" borderWidth={1} alignItems="center" justifyContent="center" flexShrink={0}
      borderColor={active?'background':'mistSage'} backgroundColor={active?'background':'transparent'}>{active?<Icon name="check" size="xs" color="juniper"/>:null}</View>
  </RadioGroup.Item>})}
 </RadioGroup>
}
const Pill=styled(View,{name:'PillChoiceButton',render:'button',flexDirection:'row',alignItems:'center',gap:'$1',height:36,paddingHorizontal:14,
  borderRadius:'$pill',borderWidth:1,cursor:'pointer',outlineColor:'focus-visible:borderColor',outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid'})
/** Single optional choice: pressed buttons, not radios, because re-select clears. */
export function PillChoice({options,value,onChange,label,align='start',disabled=false}:PillChoiceProps){
 return <XStack role="group" aria-label={label} flexWrap="wrap" gap={6} justifyContent={align==='center'?'center':'flex-start'}>
  {options.map(o=>{const on=o===value;return <Pill key={o} role="button" aria-pressed={on} aria-disabled={disabled||undefined}
    {...(isWeb?{type:'button',disabled} as Record<string,unknown>:{accessibilityRole:'button' as const,accessibilityState:{selected:on,disabled}})}
    onPress={()=>{if(!disabled)onChange(on?'':o)}} borderColor={on?'juniper':'backgroundApp'} backgroundColor={on?'juniper':'background'}>
    {on?<Icon name="check" size="xs" color="onJuniper"/>:null}<Text fontFamily="$body" fontSize="$md" fontWeight="500" color={on?'onJuniper':'juniper'}>{o}</Text>
  </Pill>})}
 </XStack>
}
