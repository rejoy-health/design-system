import type { ComponentMeta } from '../../meta/types'
export const appIconMeta: ComponentMeta = {
  name: 'AppIcon', category: 'media', platforms: ['web', 'native'],
  description: 'Standalone branded mark container composing the approved canonical Wordmark artwork.',
  storyId: 'components-appicon--gallery', magicPatternsRef: 'shared/rejoy-design-system/components/AppIcon',
  whenToUse: ['Logo tiles, brand specimens and app icon previews.'],
  whenNotToUse: ['Product-state mascot or arbitrary SVG artwork; use dedicated reviewed brand assets.'],
  a11y: ['Named image, decorative internal mark; visible label is not double-announced.','Native runtime unverified.'],
}
