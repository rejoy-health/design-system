import type { ComponentMeta } from '../../meta/types'

export const iconMeta: ComponentMeta = {
  name: 'Icon',
  category: 'media',
  platforms: ['web', 'native'],
  description:
    'Curated cross-platform Lucide icon wrapper using Tamagui semantic color tokens and standardized sizing.',
  storyId: 'components-icon--gallery',
  whenToUse: [
    'Leading or trailing icons inside buttons, inputs, alerts, and navigation items.',
    'Status indicators paired with text labels.',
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
