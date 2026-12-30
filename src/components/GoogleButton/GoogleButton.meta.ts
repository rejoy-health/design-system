import type { ComponentMeta } from '../../meta/types'

export const googleButtonMeta: ComponentMeta = {
  name: 'GoogleButton',
  category: 'actions',
  platforms: ['web', 'native'],
  description:
    'Branded Google OAuth sign-in button with official multi-color Google G mark, quiet Re:Joy surface, and loading state.',
  storyId: 'components-googlebutton--all-variants',
  whenToUse: [
    'Sign-in and sign-up flows across both patient-app and backoffice-app.',
  ],
  whenNotToUse: [
    'Generic secondary or quiet actions (use Button variant="quiet").',
  ],
  a11y: [
    'Exposes accessible button role, label, disabled, and busy states via Button.',
  ],
}
