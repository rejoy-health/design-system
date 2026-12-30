import type { ComponentMeta } from '../../meta/types'

export const emptyStateMeta: ComponentMeta = {
  name: 'EmptyState',
  category: 'feedback',
  platforms: ['web', 'native'],
  description:
    'Centered empty, error, or lobby state block with optional custom illustration or icon, Literata title, muted description, and primary/secondary actions.',
  storyId: 'components-emptystate--all-variants',
  whenToUse: [
    'Empty lists, schedule states, error fallbacks with retry buttons, and pre-join lobby screens.',
  ],
  whenNotToUse: [
    'Inline form or page banners (use Alert).',
    'Full-screen splash or auth loading states (use LoadingScreen).',
  ],
  a11y: [
    'Uses semantic heading and body contrast tokens; action buttons inherit full Button accessibility.',
  ],
}
