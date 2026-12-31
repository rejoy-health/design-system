import type { ComponentMeta } from '../../meta/types'

export const readMoreMeta: ComponentMeta = {
  name: 'ReadMore',
  category: 'navigation',
  platforms: ['web', 'native'],
  description:
    'Quiet inline link with 14px chevron that reveals secondary explanation copy on demand with accessible expand/collapse state.',
  storyId: 'components-readmore--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/ReadMore',
  whenToUse: [
    'Revealing secondary or supporting body copy on demand without cluttering the initial layout.',
    'Compact explanations of clinical terms or questionnaire instructions.',
  ],
  whenNotToUse: [
    'Section-level card collapses (use Disclosure).',
    'Navigating to another screen or external site (use Button or Link).',
  ],
  a11y: [
    'Renders role="button" with type="button", aria-expanded, and aria-controls.',
    'Chevron icon is marked aria-hidden="true".',
  ],
}
