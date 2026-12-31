import { Text,View,useTheme } from 'tamagui'
import { colorTokens } from '../../tokens'
import type { SemanticColorToken } from '../../themes'
export interface SparklineProps { points:readonly number[]; max:number; ariaLabel:string; color?:SemanticColorToken; width?:number; height?:number; emptyLabel?:string }
export function sparkCoords(points:readonly number[],max:number,width:number,height:number){
 if(!Number.isFinite(max)||max<=0||!Number.isFinite(width)||!Number.isFinite(height)||width<=20||height<=24||points.length===0||points.length>500||points.some(p=>!Number.isFinite(p)))return []
 const innerW=width-20,innerH=height-24,step=points.length>1?innerW/(points.length-1):0
 return points.map((p,i)=>({x:10+step*i,y:12+innerH-Math.max(0,Math.min(p,max))/max*innerH}))
}
export function useSparkColors(color:SemanticColorToken='juniper') {
 const theme=useTheme();return { line:String(theme[color]?.val??colorTokens.deepJuniper),guide:colorTokens.mistSage, coral:colorTokens.coral,empty:colorTokens.white }
}
export function SparkEmpty({height,label}:{height:number;label:string}){return <View width="100%" height={height} alignItems="center" justifyContent="center" borderWidth={1} borderStyle="dashed" borderRadius="$md" borderColor="mistSage" backgroundColor="backgroundApp"><Text fontFamily="$body" fontSize="$xs" color="colorMuted">{label}</Text></View>}
