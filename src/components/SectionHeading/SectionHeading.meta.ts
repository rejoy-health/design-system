import type { ComponentMeta } from '../../meta/types'

export const sectionHeadingMeta: ComponentMeta = {
  name: 'SectionHeading',
  category: 'typography',
  platforms: ['web', 'native'],
  description:
    'Literata section heading (h2 or h3) with optional muted description and trailing action slot.',
  storyId: 'components-sectionheading--default',
  magicPatternsRef: 'shared/rejoy-design-system/components/SectionTitle',
  whenToUse: [
    'Opening content groups inside a page or dashboard panel.',
    'Use patient appearance for SectionTitle 18/20px, therapist for 22/18px headings (shared/therapist/components/ui/SectionHeading.tsx), backoffice for 20px Panel titles (shared/back-office/ui.tsx).',
  ],
  whenNotToUse: [
    'Top-of-page h1 titles with breadcrumbs or back navigation (use PageHeader).',
  ],
  a11y: [
    'Renders semantic h2 or h3 elements on web via the level prop.',
  ],
}
