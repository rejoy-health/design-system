import type { ComponentMeta } from '../../meta/types'

export const pageHeaderMeta: ComponentMeta = {
  name: 'PageHeader',
  category: 'layout',
  platforms: ['web', 'native'],
  description:
    'Top-of-page header with optional router-agnostic back button, uppercase eyebrow, Literata h1 title, metadata, description, and trailing actions.',
  storyId: 'components-pageheader--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/ScreenHeader',
  whenToUse: [
    'Primary header at the top of a page or detail screen.',
  ],
  whenNotToUse: [
    'Subsection headings within a page (use SectionHeading).',
  ],
  a11y: [
    'Renders a semantic <header> containing an <h1> title on web.',
  ],
}
