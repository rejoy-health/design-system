import type { ComponentMeta } from '../../meta/types'
export const feedListMeta: ComponentMeta = {
  name: 'FeedList', category: 'layout', platforms: ['web', 'native'],
  description: 'Generic striped, inset and emphasised list rows with category labels and date/group dividers.',
  storyId: 'components-feedlist--default', magicPatternsRef: 'shared/rejoy-design-system/components/FeedList',
  whenToUse: ['Generic chronological or grouped short lists with visual row emphasis.'],
  whenNotToUse: ['Navigation, tables, virtualized long lists or clinical logic.'],
  a11y: ['List/listitem semantics; native runtime must be verified.', 'Decorative category dots and dividers hidden; category labels remain visible.', 'Motion descriptor defaults to reduced motion; consuming animation adapter supplies system preference.'],
}
