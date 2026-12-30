import type { ComponentMeta } from '../../meta/types'

export const passwordRequirementsMeta: ComponentMeta = {
  name: 'PasswordRequirements',
  category: 'forms',
  platforms: ['web', 'native'],
  description:
    'Live password validation checklist displaying pending and satisfied rules with semantic Deep Juniper check indicators.',
  storyId: 'components-passwordrequirements--all-variants',
  whenToUse: [
    'Account sign-up and invite-acceptance password creation forms.',
  ],
  whenNotToUse: [
    'Single-line field hints (use TextField hint prop).',
  ],
  a11y: [
    'Communicates pass state with both iconography and weight/color shift.',
  ],
}
