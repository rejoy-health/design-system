import type { ComponentMeta } from '../../meta/types'

export const iconMeta: ComponentMeta = {
  name: 'Icon',
  category: 'media',
  platforms: ['web', 'native'],
  description:
    'Curated cross-platform Lucide icons and Re:Joy light icon geometry using Tamagui semantic color tokens and standardized sizing.',
  storyId: 'components-icon--gallery',
  magicPatternsRef: 'shared/rejoy-design-system/components/Icon',
  whenToUse: [
    'Leading or trailing icons inside buttons, inputs, alerts, and navigation items.',
    'Status indicators paired with text labels.',
    'Re:Joy-specific icon names use exact approved Magic Patterns vector geometry.'
  ],
  whenNotToUse: [
    'Brand illustrations or custom mascot artwork (use dedicated SVG assets).',
    'Importing unapproved icon libraries directly inside consumer apps.',
  ],
  a11y: [
    'Defaults to aria-hidden=true because icons are decorative when paired with text.',
    'When used as an icon-only control, the parent button must provide an aria-label / accessibilityLabel.',
  ],
}
