import type { ComponentMeta } from '../../meta/types'

export const tabsMeta: ComponentMeta = {
  name: 'Tabs',
  category: 'navigation',
  platforms: ['web', 'native'],
  description:
    'Horizontal tab bar with pill (Deep Juniper active) and underline (Coral active indicator) variants, optional leading icon, and Badge count.',
  storyId: 'components-tabs--all-variants',
  magicPatternsRef: 'shared/therapist/components/ui/Tabs',
  whenToUse: [
    'Switching between sibling views within a page or workspace (e.g. Users vs Invitations, Group overview vs Members).',
  ],
  whenNotToUse: [
    'Primary top-level app navigation (use app shell / router navigation).',
    'Binary on/off settings (use a Switch or Toggle).',
  ],
  a11y: [
    'Uses role="tablist" with role="tab" and aria-selected on each tab.',
    'Pass ariaLabel when the tab bar is not preceded by a heading describing its scope.',
  ],
}
