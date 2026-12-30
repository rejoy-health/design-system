import { useId, useState, type ComponentRef, type Ref } from 'react'
import {
  Input as TamaguiInput,
  Text,
  TextArea as TamaguiTextArea,
  View,
  XStack,
  YStack,
  isWeb,
  styled,
  type GetProps,
} from 'tamagui'
import { Icon } from '../Icon'
import { Label } from '../Label'

const ControlShell = styled(View, {
  name: 'TextFieldShell',
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: 'background',
  borderRadius: '$md',
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: 'borderColorSubtle',
  paddingHorizontal: 14,
  transition: 'quick',

  variants: {
    focused: {
      true: {
        borderColor: 'borderColorStrong',
      },
    },
    invalid: {
      true: {
        borderColor: 'colorDanger',
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
      },
    },
    multiline: {
      true: {
        alignItems: 'flex-start',
        paddingVertical: '$2',
      },
    },
  } as const,
})

const BareInput = styled(TamaguiInput, {
  name: 'TextFieldInput',
  flex: 1,
  minWidth: 0,
  borderWidth: 0,
  borderColor: 'transparent',
  outlineColor: 'transparent',
  backgroundColor: 'transparent',
  paddingHorizontal: 0,
  paddingVertical: 10,
  fontFamily: '$body',
  fontSize: '$sm',
  lineHeight: '$sm',
  color: 'color',
  placeholderTextColor: 'colorMuted',
  outlineWidth: 0,
})

const BareTextArea = styled(TamaguiTextArea, {
  name: 'TextFieldTextArea',
  flex: 1,
  minWidth: 0,
  borderWidth: 0,
  borderColor: 'transparent',
  outlineColor: 'transparent',
  backgroundColor: 'transparent',
  paddingHorizontal: 0,
  paddingVertical: '$1',
  fontFamily: '$body',
  fontSize: '$sm',
  lineHeight: '$md',
  color: 'color',
  placeholderTextColor: 'colorMuted',
  outlineWidth: 0,
})

const ToggleButton = styled(View, {
  name: 'TextFieldToggle',
  padding: '$1',
  marginLeft: '$2',
  borderRadius: '$sm',
  cursor: 'pointer',
  backgroundColor: 'transparent hover:backgroundSubtle',
})

const HelperText = styled(Text, {
  name: 'TextFieldHelper',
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

export type TextFieldRef = ComponentRef<typeof TamaguiInput>

type BaseInputProps = Omit<
  GetProps<typeof TamaguiInput>,
  'size' | 'ref' | 'borderWidth' | 'borderColor' | 'backgroundColor'
>

export interface TextFieldProps extends BaseInputProps {
  ref?: Ref<TextFieldRef>
  label?: string
  optional?: boolean
  hint?: string
  error?: string
  multiline?: boolean
  rows?: number
  secureTextEntry?: boolean
}

export function TextField({
  ref,
  id,
  label,
  optional = false,
  hint,
  error,
  multiline = false,
  rows = 3,
  secureTextEntry = false,
  disabled = false,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const [focused, setFocused] = useState(false)
  const [revealed, setRevealed] = useState(false)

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

      <ControlShell
        focused={focused}
        invalid={Boolean(error)}
        disabled={disabled}
        multiline={multiline}
      >
        {multiline ? (
          <BareTextArea
            id={fieldId}
            disabled={disabled}
            numberOfLines={rows}
            minHeight={rows * 22 + 16}
            aria-invalid={Boolean(error) || undefined}
            onFocus={(e) => {
              setFocused(true)
              onFocus?.(e as Parameters<NonNullable<typeof onFocus>>[0])
            }}
            onBlur={(e) => {
              setFocused(false)
              onBlur?.(e as Parameters<NonNullable<typeof onBlur>>[0])
            }}
            {...(rest as GetProps<typeof BareTextArea>)}
          />
        ) : (
          <BareInput
            ref={ref}
            id={fieldId}
            disabled={disabled}
            secureTextEntry={Boolean(secureTextEntry && !revealed)}
            {...(isWeb && secureTextEntry
              ? ({ type: revealed ? 'text' : 'password' } as Record<string, unknown>)
              : {})}
            aria-invalid={Boolean(error) || undefined}
            onFocus={(e) => {
              setFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setFocused(false)
              onBlur?.(e)
            }}
            {...rest}
          />
        )}

        {secureTextEntry && !multiline ? (
          <ToggleButton
            role="button"
            aria-label={revealed ? 'Hide password' : 'Show password'}
            onPress={() => setRevealed((prev) => !prev)}
          >
            <Icon name={revealed ? 'eye-off' : 'eye'} size="sm" color="colorMuted" />
          </ToggleButton>
        ) : null}
      </ControlShell>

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
