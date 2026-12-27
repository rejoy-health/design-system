import type { ComponentMeta } from '../../meta/types'

export const actionCardMeta: ComponentMeta = {
  name: 'ActionCard',
  category: 'layout',
  platforms: ['web', 'native'],
  description:
    'Composable card layout combining a Literata title, optional status Badge, description, metadata line, and primary full-width Button action.',
  storyId: 'components-actioncard--all-states',
  magicPatternsRef: 'shared/rejoy-design-system/components/Card',
  whenToUse: [
    'Session cards, program cards, and task cards that present a summary with a status pill and single primary action.',
  ],
  whenNotToUse: [
    'Generic content containers without a title/action header pattern (use Card).',
    'Dense multi-column records (use a table on web).',
  ],
  a11y: [
    'Delegates button semantics and disabled/busy states to the design-system Button primitive.',
  ],
}
