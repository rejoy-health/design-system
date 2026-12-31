import { Text,View,XStack,styled,isWeb } from 'tamagui'
export interface ReactionItem { id:string; label:string; glyph:string; count?:number; active?:boolean }
export interface ReactionBarProps { items:readonly ReactionItem[]; onToggle:(id:string)=>void; disabled?:boolean; ariaLabel?:string }
const Pill=styled(View,{name:'ReactionButton',render:'button',flexDirection:'row',gap:'$1',height:32,alignItems:'center',paddingHorizontal:10,borderRadius:'$pill',borderWidth:1,cursor:'pointer',outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid',outlineColor:'focus-visible:borderColor'})
export function ReactionBar({items,onToggle,disabled=false,ariaLabel='Reactions'}:ReactionBarProps){
 return <XStack role="group" aria-label={ariaLabel} flexWrap="wrap" gap="$2">
  {items.map(r=><Pill key={r.id} role="button" aria-pressed={!!r.active} aria-disabled={disabled||undefined}
   aria-label={r.label+(r.count?', '+r.count:'')+(r.active?', selected':'')}
   {...(isWeb?{type:'button',disabled} as Record<string,unknown>:{accessibilityRole:'button' as const,accessibilityState:{selected:!!r.active,disabled}})}
   onPress={()=>{if(!disabled)onToggle(r.id)}} opacity={disabled?0.6:1} backgroundColor={r.active?'reactionBg':'background'} borderColor={r.active?'reactionBorder':'backgroundApp'}>
   <Text aria-hidden fontSize={13}>{r.glyph}</Text>{r.count!==undefined&&r.count>0?<Text fontSize={13} fontWeight="500" color={r.active?'juniper':'colorMuted'}>{r.count}</Text>:null}
  </Pill>)}
 </XStack>
}
