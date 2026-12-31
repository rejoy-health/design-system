import { useTheme } from 'tamagui'
import { fontTokens } from '../../tokens'
import type { DefinitionListProps } from './DefinitionList.types'
export type { DefinitionListProps,FactItem } from './DefinitionList.types'
export function DefinitionList({items}:DefinitionListProps){
 const t=useTheme()
 return <><style>{'.rejoy-facts{display:grid;gap:16px 32px;margin:0;grid-template-columns:minmax(0,1fr)}@media(min-width:640px){.rejoy-facts{grid-template-columns:repeat(2,minmax(0,1fr))}}'}</style><dl className="rejoy-facts" style={{fontFamily:fontTokens.body}}>
 {items.map(i=><div key={i.id} style={{minWidth:0}}><dt style={{fontSize:13,lineHeight:'1.5',color:t.colorMuted.val}}>{i.label}</dt><dd style={{margin:'2px 0 0',fontSize:14,fontWeight:500,lineHeight:'1.625',color:t.color.val,overflowWrap:'anywhere'}}>{i.value}</dd></div>)}</dl></>
}
