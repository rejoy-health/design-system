import { View, XStack } from 'tamagui'

export interface StepProgressProps {
  /** 1-based current step; total must be a positive integer. */
  current: number
  total: number
}

export function StepProgress({ current, total }: StepProgressProps) {
  if (!Number.isInteger(total) || total < 1 || total > 100 || !Number.isFinite(current)) return null
  const step = Math.min(total, Math.max(1, Math.trunc(current)))
  return (
    <XStack role="group" aria-label={'Step ' + step + ' of ' + total} alignItems="center" gap="$2">
      {Array.from({ length: total }, (_, index) => (
        <View key={index} width={32} height={6} borderRadius="$pill" transition="quick"
          aria-hidden={true} testID={index < step ? 'filled-step' : 'unfilled-step'}
          backgroundColor={index < step ? 'coral' : 'sandstone'} />
      ))}
    </XStack>
  )
}
