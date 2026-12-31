import type { Meta, StoryObj } from '@storybook/react-vite'
import { StepProgress } from './StepProgress'

const meta: Meta<typeof StepProgress> = { title: 'Components/StepProgress', component: StepProgress, args: { current: 2, total: 4 } }
export default meta
type Story = StoryObj<typeof StepProgress>
export const Playground: Story = {}
export const AllStates: Story = {
  render: () => <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
    <StepProgress current={1} total={4} />
    <StepProgress current={2} total={4} />
    <StepProgress current={4} total={4} />
    <StepProgress current={2} total={2} />
  </div>,
}
