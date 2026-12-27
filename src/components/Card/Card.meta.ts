import type { ComponentMeta } from '../../meta/types'

export const cardMeta: ComponentMeta = {
  name: 'Card',
  category: 'layout',
  platforms: ['web', 'native'],
  description:
    'Primary Re:Joy content surface with rounded-2xl corners, configurable padding (none, sm, md, lg), optional interactive hover border shift, and a hero Deep Juniper variant.',
  storyId: 'components-card--all-variants',
  magicPatternsRef: 'shared/rejoy-design-system/components/Card',
  whenToUse: [
    'Grouping related content on Cloud app backgrounds (sessions, programs, auth forms, dashboard panels).',
    'Use padding="none" for edge-to-edge tables or lists with internal dividers.',
    'Use variant="hero" for primary Deep Juniper spotlight banners.',
  ],
  whenNotToUse: [
    'Inline status banners or error messages (use Alert).',
    'Modal overlays or bottom sheets (use Modal).',
  ],
  a11y: [
    'When interactive is enabled with an onPress handler, provide role="button" and an accessible label.',
  ],
}
