export interface WordmarkProps {
  /** Height/width of the circular mark in px (default 34). */
  size?: number
  /** Whether to render the Re:Joy circular mark beside the lettering (default true). */
  showMark?: boolean
  /** Accessible label for screen readers. Pass empty string to mark decorative. */
  title?: string
}
