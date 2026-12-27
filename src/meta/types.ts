export type ComponentPlatform = 'web' | 'native'

export type ComponentCategory =
  | 'actions'
  | 'typography'
  | 'feedback'
  | 'forms'
  | 'layout'
  | 'navigation'
  | 'media'

export interface ComponentMeta {
  name: string
  category: ComponentCategory
  platforms: readonly ComponentPlatform[]
  description: string
  storyId: string
  whenToUse: readonly string[]
  whenNotToUse: readonly string[]
  a11y: readonly string[]
  magicPatternsRef?: string
}
