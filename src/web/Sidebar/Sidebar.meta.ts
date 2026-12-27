import type { ComponentMeta } from '../../meta/types'

export const sidebarMeta: ComponentMeta = {
  name: 'Sidebar',
  category: 'navigation',
  platforms: ['web'],
  description:
    'Web-only 248px sticky navigation sidebar with optional mobile slide-over drawer, header/footer slots, and router-agnostic nav items.',
  storyId: 'web-sidebar--default',
  whenToUse: [
    'Primary workspace navigation in web applications such as backoffice-app.',
  ],
  whenNotToUse: [
    'React Native mobile apps (use tab bars or stack navigation).',
    'In-page section switching (use Tabs).',
  ],
  a11y: [
    'Renders a <nav> landmark with aria-label and sets aria-current="page" on the active item.',
    'Mobile drawer exposes a labelled Close navigation button and backdrop dismiss.',
  ],
}
