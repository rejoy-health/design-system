import type { ComponentMeta } from '../../meta/types'

export const badgeMeta: ComponentMeta = {
  name: 'Badge',
  category: 'feedback',
  platforms: ['web', 'native'],
  description:
    'Compact pill status indicator using Re:Joy semantic tones (sage, apricot, muted, juniper, error) with optional leading icon.',
  storyId: 'components-badge--all-variants',
  whenToUse: [
    'Session statuses, user roles, group tags, and compact metadata pills.',
  ],
  whenNotToUse: [
    'Interactive buttons or dismissible filter chips (use Button or a dedicated Chip).',
    'Multi-sentence error banners (use Alert).',
  ],
  a11y: [
    'Pair semantic colors with clear text labels so status is never conveyed by color alone.',
  ],
}
