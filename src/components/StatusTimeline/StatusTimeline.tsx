import {useTheme} from 'tamagui'
import {fontTokens} from '../../tokens'
import {Icon} from '../Icon'
import {stateLabel,type StatusTimelineProps} from './StatusTimeline.types'
export type {StatusTimelineProps,TimelineStep,TimelineState} from './StatusTimeline.types'
export function StatusTimeline({steps,label='Progress'}:StatusTimelineProps){
 const t=useTheme()
 return <ol aria-label={label} style={{listStyle:'none',padding:0,margin:0,fontFamily:fontTokens.body}}>{steps.map((s,i)=>{
 const done=s.state==='done',problem=s.state==='problem',now=s.state==='now',later=s.state==='later'
 const border=problem?t.colorDanger.val:later?t.mistSage.val:t.juniper.val
 return <li key={s.id} aria-current={now?'step':undefined} style={{position:'relative',display:'flex',gap:16,paddingBottom:i<steps.length-1?20:0}}>
 {i<steps.length-1?<span aria-hidden style={{position:'absolute',width:1,top:24,bottom:0,left:11,background:done?t.juniper.val:t.mistSage.val}}/>:null}
 <span aria-hidden style={{position:'relative',boxSizing:'border-box',display:'flex',width:23,height:23,flexShrink:0,alignItems:'center',justifyContent:'center',borderRadius:'50%',border:'1.5px solid '+border,background:done?t.juniper.val:t.background.val}}>{done?<Icon name="check" color="onJuniper" size="xs"/>:problem?<Icon name="x" color="colorDanger" size="xs"/>:now?<span style={{width:8,height:8,borderRadius:'50%',background:t.juniper.val}}/>:null}</span>
 <div style={{minWidth:0,paddingTop:1}}><div style={{fontSize:14,lineHeight:'20px',color:later?t.colorMuted.val:t.color.val,fontWeight:later?400:500}}>{s.label}<span style={{position:'absolute',width:1,height:1,overflow:'hidden',clipPath:'inset(50%)',whiteSpace:'nowrap'}}>, {stateLabel[s.state]}</span></div>{s.detail?<div style={{marginTop:2,fontSize:13,lineHeight:'1.625',color:t.colorMuted.val}}>{s.detail}</div>:null}</div>
 </li>})}</ol>
}
