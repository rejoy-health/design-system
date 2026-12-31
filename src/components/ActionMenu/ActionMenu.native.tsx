import { useState } from 'react'
import { Text,View,YStack } from 'tamagui'
import { Modal } from '../Modal'
import { Button } from '../Button'
import type { ActionMenuProps } from './ActionMenu.types'
export type { ActionMenuItem,ActionMenuProps } from './ActionMenu.types'
/** Native application menu uses the shared accessible modal/sheet presentation. */
export function ActionMenu({items,label='More options',status,disabled=false,initials}:ActionMenuProps){
 const [open,setOpen]=useState(false);const inactive=disabled||items.every(i=>i.disabled)
 return <><View accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled:inactive,expanded:open&&!inactive}} alignItems="center" justifyContent="center" width={44} height={44} borderRadius="$pill" backgroundColor={initials?'sandstone':'transparent'} opacity={inactive?0.5:1} onPress={()=>{if(!inactive)setOpen(true)}}><Text fontFamily="$body" color="juniper" fontWeight="600" fontSize={15}>{initials||'…'}</Text></View>
 <Modal title={label} open={open&&!inactive} onClose={()=>setOpen(false)} size="sm"><YStack gap="$2">{status?<Text fontSize="$xs" color="colorMuted">{status}</Text>:null}{items.map(it=><Button key={it.id} variant="ghost" disabled={it.disabled} onPress={()=>{setOpen(false);it.onSelect()}}>{it.label}</Button>)}</YStack></Modal></>
}
