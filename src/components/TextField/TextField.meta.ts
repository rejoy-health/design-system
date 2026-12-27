import type { ComponentMeta } from '../../meta/types'

export const textFieldMeta: ComponentMeta = {
  name: 'TextField',
  category: 'forms',
  platforms: ['web', 'native'],
  description:
    'Unified cross-platform text input and multiline textarea with label, optional indicator, helper hint, validation error state, and built-in password visibility toggle.',
  storyId: 'components-textfield--all-states',
  magicPatternsRef: 'shared/rejoy-design-system/components/TextField',
  whenToUse: [
    'Single-line text, email, password, and search inputs across web and native forms.',
    'Multi-line reflections or notes using multiline and rows.',
  ],
  whenNotToUse: [
    'Choosing from a fixed list of options (use Select).',
    'Standalone non-form labels (use Label).',
  ],
  a11y: [
    'Automatically associates the Label with the input via React.useId() when id is not passed.',
    'Marks invalid fields with aria-invalid and announces error text with role="alert".',
    'Password toggle exposes an accessible Show/Hide password button.',
  ],
}
