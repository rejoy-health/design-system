import { Svg, Path, Circle } from 'react-native-svg'
import { BrandMarkNativeSvg } from '../Wordmark/BrandMarkSvg.native'
import { AppIconShell, type AppIconProps } from './AppIcon.shared'
export function AppIcon(props: AppIconProps) {
  return <AppIconShell {...props} renderMark={({simplified,...mark}) => simplified ? <Svg width={mark.size} height={mark.size} viewBox="0 0 100 100" fill="none"><Path d="M 76.8700577 23.1299423 A 38 38 0 1 1 23.1299423 23.1299423" stroke={mark.outerColor} strokeWidth={14} strokeLinecap="round" fill="none"/><Circle cx={50} cy={11.8162338} r={14} fill={mark.dotColor}/></Svg> : <BrandMarkNativeSvg {...mark}/>} />
}
export type { AppIconProps, AppIconMode, AppIconShape, AppIconVariant } from './AppIcon.shared'
