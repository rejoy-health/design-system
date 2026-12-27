import type { ComponentMeta } from '../../meta/types'

export const selectMeta: ComponentMeta = {
  name: 'Select',
  category: 'forms',
  platforms: ['web', 'native'],
  description:
    'Typed cross-platform select dropdown with label, hint, and error state that adapts to a BottomSheet picker on touch/native devices.',
  storyId: 'components-select--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/TextField',
  whenToUse: [
    'Choosing a single value from a known set of options (roles, cohorts, timezones, statuses).',
  ],
  whenNotToUse: [
    'Switching between visible page sections (use Tabs).',
    'Free-form text entry (use TextField).',
  ],
  a11y: [
    'Associates the Label with the trigger via React.useId().',
    'Keyboard-navigable dropdown on web and accessible sheet picker on touch devices.',
  ],
}
