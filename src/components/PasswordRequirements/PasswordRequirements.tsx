import { Text, XStack, YStack } from 'tamagui'
import { Icon } from '../Icon'

export interface PasswordRuleItem {
  id: string
  label: string
  passed: boolean
}

export interface PasswordRequirementsProps {
  rules: readonly PasswordRuleItem[]
}

export function PasswordRequirements({ rules }: PasswordRequirementsProps) {
  return (
    <YStack gap="$1" paddingTop="$1">
      {rules.map((rule) => (
        <XStack key={rule.id} alignItems="center" gap="$2">
          {rule.passed ? (
            <Icon name="check" size="xs" color="colorHeading" />
          ) : (
            <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="$colorMuted">
              •
            </Text>
          )}
          <Text
            fontFamily="$body"
            fontSize="$xs"
            lineHeight="$xs"
            fontWeight={rule.passed ? '500' : '400'}
            color={rule.passed ? '$colorHeading' : '$colorMuted'}
          >
            {rule.label}
          </Text>
        </XStack>
      ))}
    </YStack>
  )
}
