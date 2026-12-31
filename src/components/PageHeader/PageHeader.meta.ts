import type { ComponentMeta } from '../../meta/types'

export const pageHeaderMeta: ComponentMeta = {
  name: 'PageHeader',
  category: 'layout',
  platforms: ['web', 'native'],
  description:
    'Page heading with an optional back action, eyebrow, title, metadata and trailing actions. Use screen for a compact navigation header with a muted title or custom centre content.',
  storyId: 'components-pageheader--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/ScreenHeader',
  whenToUse: [
    'Primary header at the top of a page or detail screen.',
    'The compact flow header uses a translucent 80% app surface and 12px backdrop blur on web; native uses opaque backgroundApp. Live and bare tones retain their original surfaces.',
  ],
  whenNotToUse: [
    'Subsection headings within a page (use SectionHeading).',
  ],
  a11y: [
    'Page layout renders an h1 on web. Screen layout uses a compact title or custom content.',
    'The screen back control has an accessible label and keyboard focus indicator.',
  ],
}
