import type { ComponentMeta } from '../../meta/types'

export const dividerMeta: ComponentMeta = {
  name: 'Divider',
  category: 'layout',
  platforms: ['web', 'native'],
  description:
    'Horizontal separator line using subtle Mist Sage border token, with an optional centered muted text label.',
  storyId: 'components-divider--all-variants',
  whenToUse: [
    'Separating authentication methods (e.g., Google sign-in vs email/password).',
    'Dividing content sections inside cards or drawers.',
  ],
  whenNotToUse: [
    'Adding whitespace between elements without a visual rule (use stack gap tokens instead).',
  ],
  a11y: [
    'Centered label uses readable muted contrast against the light background.',
  ],
}
