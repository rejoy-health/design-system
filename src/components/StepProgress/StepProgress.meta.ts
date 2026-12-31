import type { ComponentMeta } from '../../meta/types'

export const stepProgressMeta: ComponentMeta = {
  name: 'StepProgress',
  category: 'navigation',
  platforms: ['web', 'native'],
  description: "Cumulative coral and sandstone segmented step indicator.",
  storyId: 'components-stepprogress--all-states',
  whenToUse: ["Multi-step intake or setup flows."],
  whenNotToUse: ["Task progress with an unknown total."],
  a11y: ["A single group label announces current and total; individual segments are decorative."],
}
