import type { ComponentMeta } from '../../meta/types'

export const wordmarkMeta: ComponentMeta = {
  name: 'Wordmark',
  category: 'media',
  platforms: ['web', 'native'],
  description:
    'Official Re:Joy brand lockup pairing the circular Juniper/Coral mark with the two-tone Literata wordmark.',
  storyId: 'components-wordmark--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/Wordmark',
  whenToUse: [
    'App shell sidebars, authentication headers, and onboarding splash screens.',
  ],
  whenNotToUse: [
    'Inline mentions of Re:Joy inside body copy (use plain text).',
  ],
  a11y: [
    'Announces "Re:Joy" as an accessible image by default; pass title="" when decorative.',
  ],
}
