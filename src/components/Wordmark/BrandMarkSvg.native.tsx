import { Path, Svg } from 'react-native-svg'
import { useTheme } from 'tamagui'
import { colorTokens } from '../../tokens'
import { BRAND_MARK_PATHS } from './BrandMarkPaths'

export { BRAND_MARK_PATHS }

export function BrandMarkNativeSvg({
  size = 34,
  outerColor,
  innerColor,
  dotColor,
}: {
  size?: number
  outerColor?: string
  innerColor?: string
  dotColor?: string
}) {
  const theme = useTheme()
  const juniper = outerColor ?? (theme.juniper?.val as string | undefined) ?? colorTokens.deepJuniper
  const sage = innerColor ?? (theme.mistSage?.val as string | undefined) ?? colorTokens.mistSage
  const coral = dotColor ?? (theme.coral?.val as string | undefined) ?? colorTokens.coral

  return (
    <Svg width={size} height={size} viewBox="20 19 76 76" fill="none">
      <Path
        d={BRAND_MARK_PATHS.outer}
        stroke={juniper}
        strokeWidth={6.48}
        strokeLinecap="round"
      />
      <Path
        d={BRAND_MARK_PATHS.inner}
        stroke={sage}
        strokeWidth={6.48}
        strokeLinecap="round"
      />
      <Path d={BRAND_MARK_PATHS.dot} fill={coral} />
    </Svg>
  )
}
