import type { ReactNode } from 'react'
import { Text, View, XStack, styled, isWeb } from 'tamagui'
import { Icon, type IconName } from '../Icon'
import type { SemanticColorToken } from '../../themes'
export interface MobileNavItem { id: string; label: string; icon?: IconName; renderIcon?: (color: SemanticColorToken) => ReactNode; disabled?: boolean }
export interface MobileNavProps { items: readonly MobileNavItem[]; active?: string; onNavigate: (id: string) => void; ariaLabel?: string }
const NavButton = styled(View, { name:'MobileNavItem',render:'button', borderWidth:0, borderRadius:'$md',
  backgroundColor:'transparent', minHeight:44,minWidth:44,paddingHorizontal:'$3',paddingVertical:'$1',
  alignItems:'center',justifyContent:'center',gap:2,cursor:'pointer',
  outlineColor:'focus-visible:borderColor',outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid' })
export function MobileNav({items,active,onNavigate,ariaLabel='Primary'}: MobileNavProps) {
 return <XStack render={isWeb?'nav':undefined} role="navigation" aria-label={ariaLabel} flexShrink={0}
  backgroundColor="background" borderTopWidth={1} borderTopColor="backgroundApp" padding="$2" justifyContent="space-around" alignItems="center">
  {items.map(item=>{const selected=item.id===active, color=selected?'coral':'colorMuted'
   return <NavButton key={item.id} role="button" aria-current={selected?'page':undefined} aria-disabled={item.disabled||undefined}
    {...(isWeb?{type:'button',disabled:item.disabled} as Record<string,unknown>:{accessibilityRole:'tab' as const,accessibilityState:{selected,disabled:!!item.disabled}})}
    onPress={()=>{if(!selected&&!item.disabled)onNavigate(item.id)}}>
    {item.renderIcon ? item.renderIcon(color) : item.icon ? <Icon name={item.icon} size="md" color={color}/> : null}
    <Text fontFamily="$body" fontSize={10} lineHeight="$xs" fontWeight="500" color={color} numberOfLines={1}>{item.label}</Text>
   </NavButton>})}
 </XStack>
}
