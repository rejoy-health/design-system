import { sparkCoords,useSparkColors,SparkEmpty,type SparklineProps } from './Sparkline.shared'
export function Sparkline({points,max,ariaLabel,color='juniper',width=320,height=84,emptyLabel='No data yet'}:SparklineProps){
 const pal=useSparkColors(color),coords=sparkCoords(points,max,width,height)
 if(!coords.length)return <SparkEmpty height={Number.isFinite(height)&&height>0?height:84} label={emptyLabel}/>
 return <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" width="100%" role="img" aria-label={ariaLabel} style={{display:'block',height:'auto',maxWidth:'100%'}}>
  {[0,.5,1].map(t=><line key={t} x1={10} x2={width-10} y1={12+(height-24)*t} y2={12+(height-24)*t} stroke={pal.guide} strokeWidth={1} opacity={0.6}/>)}
  <polyline points={coords.map(c=>c.x.toFixed(1)+','+c.y.toFixed(1)).join(' ')} fill="none" stroke={pal.line} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"/>
  {coords.map((c,i)=><circle key={i} cx={c.x} cy={c.y} r={i===coords.length-1?4.5:3} fill={i===coords.length-1?pal.coral:pal.empty} stroke={i===coords.length-1?pal.coral:pal.line} strokeWidth={1.5}/>)}
 </svg>
}
export type { SparklineProps } from './Sparkline.shared'
