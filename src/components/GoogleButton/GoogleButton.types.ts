export interface GoogleButtonProps {
  /** Label text (defaults to "Continue with Google"). */
  label?: string
  /** Show loading spinner and disable interaction. */
  loading?: boolean
  /** Disable interaction. */
  disabled?: boolean
  /** Stretch to fill container width (default true). */
  fullWidth?: boolean
  /** Press handler. */
  onPress?: () => void
}
