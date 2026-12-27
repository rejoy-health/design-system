import type { ComponentMeta } from '../../meta/types'

export const modalMeta: ComponentMeta = {
  name: 'Modal',
  category: 'feedback',
  platforms: ['web', 'native'],
  description:
    'Accessible modal dialog on desktop web that automatically adapts to a swipe-to-dismiss BottomSheet on touch/native platforms via Tamagui Adapt.',
  storyId: 'components-modal--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/Modal',
  whenToUse: [
    'Focused form flows, confirmations, and detail overlays (invite user, create session, edit member).',
  ],
  whenNotToUse: [
    'Non-blocking feedback banners (use Alert).',
    'Long multi-step pages that belong on their own route.',
  ],
  a11y: [
    'Renders an accessible dialog with labelled title, optional description, Escape-to-close, and labelled Close button.',
    'Adapts to a touch-friendly bottom sheet with drag handle on mobile devices.',
  ],
}
