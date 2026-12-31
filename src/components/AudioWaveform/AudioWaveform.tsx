import { useEffect,useState } from 'react'
import { View,XStack,isWeb } from 'tamagui'
import type { SemanticColorToken } from '../../themes'
export interface AudioWaveformProps { playing:boolean; bars?:number; color?:SemanticColorToken; reduceMotion?:boolean }
export function AudioWaveform({playing,bars=10,color='colorMuted',reduceMotion=false}:AudioWaveformProps){
 const [tick,setTick]=useState(0)
 const [systemReduced,setSystemReduced]=useState(false)
 useEffect(()=>{if(!isWeb||typeof window==='undefined'||!window.matchMedia)return;const m=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setSystemReduced(m.matches);change();m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[])
 const reduced=reduceMotion||systemReduced
 useEffect(()=>{setTick(0);if(!playing||reduced)return;const start=Date.now();const id=setInterval(()=>setTick(Date.now()-start),70);return()=>clearInterval(id)},[playing,reduced])
 const count=Number.isFinite(bars)?Math.max(1,Math.min(64,Math.floor(bars))):10
 return <XStack aria-hidden height={24} gap="$1" alignItems="center">
  {Array.from({length:count},(_,i)=>{const period=800+(i%3)*200;const elapsed=Math.max(0,tick-i*100);const phase=reduced?i*.15:elapsed/period;const h=playing?Math.round(5+19*(1-Math.cos(2*Math.PI*phase))/2):5;return <View key={i} width={4} height={h} backgroundColor={color} opacity={0.7} borderRadius="$pill" transition={reduced?undefined:'quick'}/>})}
 </XStack>
}
