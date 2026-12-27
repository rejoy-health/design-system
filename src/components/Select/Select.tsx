import { useId } from 'react'
import {
  Adapt,
  Select as TamaguiSelect,
  Sheet,
  Text,
  XStack,
  YStack,
  styled,
} from 'tamagui'
import { Icon } from '../Icon'
import { Label } from '../Label'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
  disabled?: boolean
}

const HelperText = styled(Text, {
  name: 'SelectHelper',
  fontFamily: '$body',
  fontSize: '$xs',
  lineHeight: '$xs',

  variants: {
    tone: {
      hint: { color: 'colorMuted' },
      error: { color: 'colorDanger' },
    },
  } as const,
})

export interface SelectProps<T extends string = string> {
  id?: string
  label?: string
  optional?: boolean
  hint?: string
  error?: string
  placeholder?: string
  disabled?: boolean
  options: readonly SelectOption<T>[]
  value: T
  onValueChange: (value: T) => void
}

export function Select<T extends string = string>({
  id,
  label,
  optional = false,
  hint,
  error,
  placeholder = 'Select an option',
  disabled = false,
  options,
  value,
  onValueChange,
}: SelectProps<T>) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const selectedOption = options.find((opt) => opt.value === value)

  return (
    <YStack gap={6} width="100%">
      {label ? (
        <XStack alignItems="center" gap="$1">
          <Label htmlFor={fieldId}>{label}</Label>
          {optional ? (
            <Text fontFamily="$body" fontSize="$xs" color="colorMuted">
              (optional)
            </Text>
          ) : null}
        </XStack>
      ) : null}

      <TamaguiSelect
        id={fieldId}
        value={value}
        onValueChange={(next) => onValueChange(next as T)}
      >
        <TamaguiSelect.Trigger
          id={fieldId}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          width="100%"
          minHeight={42}
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
          gap="$2"
          paddingHorizontal={14}
          paddingVertical="$2"
          borderRadius="$md"
          borderWidth={1}
          borderColor={error ? 'colorDanger' : 'borderColorSubtle'}
          backgroundColor="background"
          opacity={disabled ? 0.6 : 1}
        >
          <TamaguiSelect.Value
            placeholder={placeholder}
            fontFamily="$body"
            fontSize="$sm"
            color="color"
          >
            {selectedOption?.label}
          </TamaguiSelect.Value>
          <Icon name="chevron-down" size="sm" color="colorMuted" />
        </TamaguiSelect.Trigger>

        <Adapt platform="touch">
          <Sheet modal dismissOnSnapToBottom zIndex={200}>
            <Sheet.Overlay backgroundColor="scrim" />
            <Sheet.Handle backgroundColor="borderColorSubtle" />
            <Sheet.Container backgroundColor="background" padding="$4">
              <Sheet.ScrollView>
                <Adapt.Contents />
              </Sheet.ScrollView>
            </Sheet.Container>
          </Sheet>
        </Adapt>

        <TamaguiSelect.Content>
          <TamaguiSelect.Viewport
            backgroundColor="background"
            borderRadius="$md"
            borderWidth={1}
            borderColor="borderColorSubtle"
            padding="$1"
          >
            <TamaguiSelect.Group>
              {options.map((opt) => (
                <TamaguiSelect.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  flexDirection="row"
                  alignItems="center"
                  paddingHorizontal="$3"
                  paddingVertical="$2"
                  borderRadius="$sm"
                  cursor="pointer"
                  backgroundColor="transparent hover:backgroundHover"
                >
                  <TamaguiSelect.ItemText
                    fontFamily="$body"
                    fontSize="$sm"
                    color="color"
                  >
                    {opt.label}
                  </TamaguiSelect.ItemText>
                  <TamaguiSelect.ItemIndicator marginLeft="auto">
                    <Icon name="check" size="xs" color="colorHeading" />
                  </TamaguiSelect.ItemIndicator>
                </TamaguiSelect.Item>
              ))}
            </TamaguiSelect.Group>
          </TamaguiSelect.Viewport>
        </TamaguiSelect.Content>
      </TamaguiSelect>

      {error ? (
        <HelperText tone="error" role="alert">
          {error}
        </HelperText>
      ) : hint ? (
        <HelperText tone="hint">{hint}</HelperText>
      ) : null}
    </YStack>
  )
}
