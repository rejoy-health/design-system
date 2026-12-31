import { Svg,Path } from 'react-native-svg'
import { View } from 'tamagui'
import { colorTokens } from '../../tokens'
import { sparkCoords,useSparkColors,SparkEmpty,type SparklineProps } from './Sparkline.shared'
export function Sparkline({points,max,ariaLabel,color='juniper',width=320,height=84,emptyLabel='No data yet'}:SparklineProps){
 const pal=useSparkColors(color),coords=sparkCoords(points,max,width,height)
 if(!coords.length)return <SparkEmpty height={Number.isFinite(height)&&height>0?height:84} label={emptyLabel}/>
 return <View accessible accessibilityRole="image" accessibilityLabel={ariaLabel}><Svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
  {[0,.5,1].map(t=>{const y=12+(height-24)*t;return <Path key={t} d={'M 10 '+y+' H '+(width-10)} stroke={colorTokens.mistSageBorder} strokeWidth={1}/>})}
  <Path d={coords.map((c,i)=>(i?'L ':'M ')+c.x.toFixed(1)+' '+c.y.toFixed(1)).join(' ')} fill="none" stroke={pal.line} strokeWidth={1.75} strokeLinecap="round"/>
  {coords.map((c,i)=>{const last=i===coords.length-1,r=last?4.5:3;const d='M '+(c.x-r)+' '+c.y+' a '+r+' '+r+' 0 1 0 '+(2*r)+' 0 a '+r+' '+r+' 0 1 0 '+(-2*r)+' 0';return <Path key={i} d={d} fill={last?pal.coral:pal.empty} stroke={last?pal.coral:pal.line} strokeWidth={1.5}/>})}
 </Svg></View>
}
export type { SparklineProps } from './Sparkline.shared'
