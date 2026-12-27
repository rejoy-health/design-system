import type { ComponentMeta } from '../../meta/types'

export const alertMeta: ComponentMeta = {
  name: 'Alert',
  category: 'feedback',
  platforms: ['web', 'native'],
  description:
    'Inline status banner and callout surface supporting error, success, calm, and warm semantic tones with automatic icon tinting and optional dismiss action.',
  storyId: 'components-alert--all-tones',
  magicPatternsRef: 'shared/rejoy-design-system/components/Callout',
  whenToUse: [
    'Form validation errors, API feedback, and action confirmations (error / success).',
    'Quiet reassurance or privacy asides (calm) and gentle notices (warm).',
  ],
  whenNotToUse: [
    'Short 1–2 word status tags on cards or rows (use Badge).',
    'Blocking confirmations that require user input (use Modal).',
  ],
  a11y: [
    'Uses role="alert" for error tone and role="status" for non-error tones.',
    'Dismiss button exposes role="button" and aria-label="Dismiss".',
  ],
}
