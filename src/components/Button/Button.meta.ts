import type { ComponentMeta } from '../../meta/types'

export const buttonMeta: ComponentMeta = {
  name: 'Button',
  category: 'actions',
  platforms: ['web', 'native'],
  description:
    'Primary interactive action control with Re:Joy brand variants, rounded/pill shapes, icon slots, loading spinner, and platform-tuned motion.',
  storyId: 'components-button--all-variants',
  whenToUse: [
    'Triggering primary or secondary user actions (submit, confirm, cancel, navigate).',
    'Use shape="pill" for patient-app primary CTAs and shape="rounded" (default) for backoffice actions.',
    'Magic Patterns patient intent mapping: primary to primary, secondary to juniper, outline to quiet, ghost to ghost, quiet to tertiary. Set pill and fullWidth explicitly; outline border intent is a review decision; secondary remains a stronger Juniper outline.',
  ],
  whenNotToUse: [
    'Inline text links inside paragraphs (use a Link/Text component instead).',
    'Toggling persistent binary state (use Switch or Checkbox).',
  ],
  a11y: [
    'Renders role="button" with keyboard focus-visible ring on web.',
    'Sets aria-busy when loading=true and blocks onPress when disabled or loading.',
  ],
}
