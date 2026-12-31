import { View, styled, isWeb } from 'tamagui'

export interface ToggleProps {
  /** Whether the switch is on. */
  checked: boolean
  /** Called with the next value when the switch is pressed. */
  onChange: (checked: boolean) => void
  /** Id of the visible element that names this switch (preferred). */
  labelledBy?: string
  /** Accessible name when there is no visible label to point at. */
  label?: string
  disabled?: boolean
}

const ToggleTrack = styled(View, {
  name: 'ToggleTrack',
  render: 'button',
  role: 'switch',
  position: 'relative',
  display: 'flex',
  width: 40,
  height: 24,
  borderRadius: '$pill',
  borderWidth: 0,
  cursor: 'pointer',
  padding: 2,
  transition: 'quick',
  outlineColor: 'focus-visible:borderColor',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:2px',
  outlineOffset: 'focus-visible:2px',

  variants: {
    checked: {
      true: {
        backgroundColor: 'juniper',
      },
      false: {
        backgroundColor: 'toggleTrackMuted',
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        cursor: 'not-allowed',
      },
    },
  } as const,
})

const ToggleThumb = styled(View, {
  name: 'ToggleThumb',
  width: 20,
  height: 20,
  borderRadius: '$pill',
  backgroundColor: 'background',
  transition: 'quick',

  variants: {
    checked: {
      true: {
        x: 16,
      },
      false: {
        x: 0,
      },
    },
  } as const,
})

export function Toggle({
  checked,
  onChange,
  labelledBy,
  label,
  disabled = false,
}: ToggleProps) {
  const handlePress = () => {
    if (!disabled) {
      onChange(!checked)
    }
  }

  return (
    <ToggleTrack
      checked={checked}
      disabled={disabled}
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      aria-disabled={disabled || undefined}
      onPress={handlePress}
      {...(isWeb
        ? ({ type: 'button' } as Record<string, unknown>)
        : {
            accessible: true,
            accessibilityRole: 'switch' as const,
            accessibilityState: { checked, disabled },
          })}
    >
      <ToggleThumb checked={checked} aria-hidden={true} />
    </ToggleTrack>
  )
}
