import type { Meta, StoryObj } from '@storybook/react-vite'
import { Eyebrow } from './Eyebrow'
const meta: Meta<typeof Eyebrow> = { title: 'Components/Eyebrow', component: Eyebrow, args: { children: 'Review your notes', tone: 'muted' } }
export default meta
type Story = StoryObj<typeof Eyebrow>
export const Playground: Story = {}
export const AllTones: Story = {
  render: () => <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <Eyebrow tone="sage">Sage</Eyebrow>
    <Eyebrow tone="coral">Coral</Eyebrow>
    <Eyebrow tone="juniper" as="h2">Juniper heading</Eyebrow>
    <Eyebrow tone="muted">Muted</Eyebrow>
    <Eyebrow tone="juniper" as="label" htmlFor="example">Example field</Eyebrow>
    <input id="example" />
  </div>,
}
