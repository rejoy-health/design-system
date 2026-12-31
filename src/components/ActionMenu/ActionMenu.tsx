import { useEffect,useId,useRef,useState } from 'react'
import { useTheme } from 'tamagui'
import { fontTokens } from '../../tokens'
import { Icon } from '../Icon'
import type { ActionMenuProps } from './ActionMenu.types'
export type { ActionMenuItem,ActionMenuProps } from './ActionMenu.types'
/** Generic action menu. The caller owns all actions and domain logic. */
export function ActionMenu({items,label='More options',status,disabled=false,initials}:ActionMenuProps){
 const [open,setOpen]=useState(false);const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),menu=useRef<HTMLDivElement>(null);const id=useId();const theme=useTheme();const inactive=disabled||items.every(i=>i.disabled)
 const col={juniper:theme.juniper.val,bg:theme.background.val,cloud:theme.backgroundApp.val,muted:theme.colorMuted.val,sandstone:theme.sandstone.val,focus:theme.borderColor.val}
 useEffect(()=>{if(!open)return;const list=()=>Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')??[]);list()[0]?.focus();const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false)};const key=(e:KeyboardEvent)=>{if(!root.current?.contains(document.activeElement))return;const enabled=list(),i=enabled.indexOf(document.activeElement as HTMLButtonElement);if(e.key==='Escape'){e.preventDefault();setOpen(false);trigger.current?.focus()}else if(e.key==='Tab'){setOpen(false)}else if(enabled.length&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?enabled.length-1:e.key==='ArrowDown'?(i+1)%enabled.length:(i-1+enabled.length)%enabled.length;enabled[next]?.focus()}};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}},[open])
 const visible=open&&!inactive
 return <div ref={root} style={{position:'relative',display:'inline-block',fontFamily:fontTokens.body}}>
 <button ref={trigger} type="button" disabled={inactive} aria-label={label} aria-haspopup="menu" aria-expanded={visible} aria-controls={visible?id:undefined} onClick={()=>setOpen(v=>!v)} style={{display:'flex',alignItems:'center',justifyContent:'center',width:44,height:44,border:0,borderRadius:9999,background:initials?col.sandstone:'transparent',color:col.juniper,cursor:inactive?'default':'pointer',fontSize:15,fontWeight:600,opacity:inactive?.5:1}}>{initials||<Icon name="ellipsis" size="md" color="juniper" aria-hidden/>}</button>
 {visible?<div ref={menu} id={id} role="menu" aria-label={label} style={{position:'absolute',right:0,top:'calc(100% + 4px)',zIndex:30,minWidth:initials?200:220,background:col.bg,border:'1px solid '+col.cloud,borderRadius:16,padding:'6px 0',boxShadow:'0 8px 24px rgba(0,0,0,.12)',overflow:'hidden'}}>
 {status?<div style={{padding:'6px 16px 8px',fontSize:12,color:col.muted,borderBottom:'1px solid '+col.cloud,marginBottom:4}}>{status}</div>:null}
 {items.map(it=><button key={it.id} role="menuitem" type="button" disabled={it.disabled} tabIndex={-1} onFocus={e=>{e.currentTarget.style.background=col.cloud;e.currentTarget.style.outline='2px solid '+col.focus;e.currentTarget.style.outlineOffset='-2px'}} onBlur={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.outline=''}} onClick={()=>{if(!it.disabled){setOpen(false);trigger.current?.focus();it.onSelect()}}} style={{width:'100%',border:0,background:'transparent',padding:'10px 16px',minHeight:44,textAlign:'left',fontFamily:'inherit',fontSize:initials?14:15,color:col.juniper,opacity:it.disabled?.5:1,cursor:it.disabled?'default':'pointer'}}>{it.label}</button>)}
 </div>:null}
 </div>
}
