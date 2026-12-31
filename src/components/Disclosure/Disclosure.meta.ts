import type { ComponentMeta } from '../../meta/types'

export const disclosureMeta: ComponentMeta = {
  name: 'Disclosure',
  category: 'navigation',
  platforms: ['web', 'native'],
  description:
    'Collapsible disclosure section with uppercase header, optional badge count, quiet description, and rotating chevron.',
  storyId: 'components-disclosure--all-variants',
  magicPatternsRef: 'shared/rejoy-design-system/components/Disclosure',
  whenToUse: [
    'Progressive disclosure of secondary information or advanced form options.',
    'Collapsible sections inside Cards or list items.',
  ],
  whenNotToUse: [
    'Navigating between full pages or modal workflows (use Tabs or Modal).',
    'Inline paragraph text expansion (use ReadMore).',
  ],
  a11y: [
    'Renders role="button" with type="button", aria-expanded, and aria-controls linking trigger to content.',
    'Provides accessibilityRole="button" and accessibilityState={{ expanded }} on native platforms.',
  ],
}
