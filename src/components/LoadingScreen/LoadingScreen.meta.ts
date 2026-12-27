import type { ComponentMeta } from '../../meta/types'

export const loadingScreenMeta: ComponentMeta = {
  name: 'LoadingScreen',
  category: 'feedback',
  platforms: ['web', 'native'],
  description:
    'Full-surface Re:Joy loading and splash state with optional custom illustration slot (or Spinner fallback), Wordmark, subtitle, and status text.',
  storyId: 'components-loadingscreen--default',
  whenToUse: [
    'App boot, auth session hydration, or full-page route transitions across web and mobile.',
  ],
  whenNotToUse: [
    'Inline button submit states (use Button loading prop).',
    'Small in-card loading indicators (use Tamagui Spinner).',
  ],
  a11y: [
    'Uses role="status" and aria-live="polite" so screen readers announce loading progress.',
  ],
}
