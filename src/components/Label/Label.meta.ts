import type { ComponentMeta } from '../../meta/types'

export const labelMeta: ComponentMeta = {
  name: 'Label',
  category: 'typography',
  platforms: ['web', 'native'],
  description:
    'Medium-weight body label for form fields, section captions, and status metadata using Inter and semantic tones.',
  storyId: 'components-label--all-variants',
  whenToUse: [
    'Form field labels, helper captions (tone="muted"), and inline validation errors (tone="danger").',
  ],
  whenNotToUse: [
    'Page or section headings (use Heading with Literata font).',
    'Long-form multi-paragraph body copy.',
  ],
  a11y: [
    'Maintains readable contrast across light and dark themes via semantic color tokens.',
  ],
}
