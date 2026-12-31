import type { ComponentMeta } from '../../meta/types'

export const eyebrowMeta: ComponentMeta = {
  name: 'Eyebrow',
  category: 'typography',
  platforms: ['web', 'native'],
  description: "Fixed-size uppercase eyebrow with four semantic brand tones.",
  storyId: 'components-eyebrow--all-tones',
  whenToUse: ["Compact section labels and small screen heading labels."],
  whenNotToUse: ["Long body text or a primary display heading."],
  a11y: ["Use a contrast-appropriate tone; web headings and labels have explicit semantics. Native runtime remains unverified."],
}
