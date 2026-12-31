import type { Meta, StoryObj } from '@storybook/react'
import { XStack } from 'tamagui'
import { AppIcon } from './AppIcon'
const meta: Meta<typeof AppIcon> = { title: 'Components/AppIcon', component: AppIcon }
export default meta
type Story = StoryObj<typeof AppIcon>
export const Gallery: Story = { render: () => <XStack gap="$4" alignItems="center" flexWrap="wrap">
  <AppIcon label="Light"/><AppIcon mode="dark" label="Dark"/><AppIcon shape="circle" label="Circle"/>
  <AppIcon variant="mono" label="Mono"/><AppIcon bgColor="coral" label="Coral"/><AppIcon size={24} bare/>
</XStack> }
