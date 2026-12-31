import type { Meta, StoryObj } from '@storybook/react'
import { Paragraph, YStack } from 'tamagui'
import { Wordmark } from './Wordmark'

const meta: Meta<typeof Wordmark> = {
  title: 'Components/Wordmark',
  component: Wordmark,
  parameters: {
    layout: 'centered',
  },
  args: {
    size: 34,
    showMark: true,
    title: 'Re:Joy',
  },
}

export default meta
type Story = StoryObj<typeof Wordmark>

export const Default: Story = {}

export const Variants: Story = {
  render: () => (
    <YStack gap="$4">
      <Paragraph size="$2" color="$colorMuted">
        Standard lockup (size 34) — Authentic brand mark &amp; bespoke vector letterforms
      </Paragraph>
      <Wordmark size={34} />
      <Paragraph size="$2" color="$colorMuted">
        Small lockup (size 28)
      </Paragraph>
      <Wordmark size={28} />
      <Paragraph size="$2" color="$colorMuted">
        Large lockup (size 48)
      </Paragraph>
      <Wordmark size={48} />
      <Paragraph size="$2" color="$colorMuted">
        Vector lettering only (showMark=false)
      </Paragraph>
      <Wordmark showMark={false} />
    </YStack>
  ),
}

export const BrandMarkComparison: Story = {
  render: () => (
    <YStack gap="$4" padding="$4" backgroundColor="$backgroundApp" borderRadius="$md">
      <Paragraph size="$3" fontWeight="600" color="$colorHeading">
        Official Re:Joy Brand Foundations (Icon + Vector Letterforms)
      </Paragraph>
      <Paragraph size="$2" color="$colorMuted">
        Icon: Juniper outer 270° arc, Mist Sage inner arc, Coral focal node. Letterforms: Re: ink (#3A3A3A), Joy coral (#F37061).
      </Paragraph>
      <YStack gap="$3">
        <Wordmark size={42} />
        <Wordmark size={34} />
        <Wordmark size={24} />
      </YStack>
    </YStack>
  ),
}
