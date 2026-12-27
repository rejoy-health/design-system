import type { ComponentMeta } from '../../meta/types'

export const avatarMeta: ComponentMeta = {
  name: 'Avatar',
  category: 'media',
  platforms: ['web', 'native'],
  description:
    'Initials-only circular person avatar on a warm Re:Joy palette surface (sandstone, sage, apricot) across sm, md, lg, and xl sizes.',
  storyId: 'components-avatar--all-variants',
  magicPatternsRef: 'shared/rejoy-design-system/components/PersonAvatar',
  whenToUse: [
    'Representing therapists, group members, clinicians, or the signed-in user via initials.',
  ],
  whenNotToUse: [
    'Member photos — Re:Joy intentionally uses initials rather than photographs in groups.',
    'Status pills or counts (use Badge).',
  ],
  a11y: [
    'Pass name when the avatar stands alone so screen readers announce it with role="img".',
    'Omit name when the full name is already rendered next to the avatar so it stays aria-hidden.',
  ],
}
