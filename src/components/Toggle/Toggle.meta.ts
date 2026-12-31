import type { ComponentMeta } from '../../meta/types'

export const toggleMeta: ComponentMeta = {
  name: 'Toggle',
  category: 'forms',
  platforms: ['web', 'native'],
  description:
    'Immediate on/off switch control (40x24px track, 20x20px thumb) with Juniper active state and accessible switch semantics.',
  storyId: 'components-toggle--all-variants',
  magicPatternsRef: 'shared/rejoy-design-system/components/Toggle',
  whenToUse: [
    'Immediate binary settings that apply without a confirmation step (push notifications, sound effects, sharing preferences).',
  ],
  whenNotToUse: [
    'Form fields requiring an explicit submit button (use Checkbox or RadioGroup).',
    'Selecting between multiple named options (use Select or Tabs).',
  ],
  a11y: [
    'Renders role="switch" with aria-checked, aria-labelledby, and optional aria-label.',
    'Provides accessibilityRole="switch" and accessibilityState={{ checked, disabled }} on native.',
  ],
}
