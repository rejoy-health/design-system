import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'juniper', 'secondary', 'quiet', 'ghost', 'tertiary', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    shape: {
      control: 'select',
      options: ['rounded', 'pill'],
    },
  },
  args: {
    children: 'Continue',
    variant: 'primary',
    size: 'md',
    shape: 'rounded',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 720 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="juniper">Juniper</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="quiet">Quiet</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="danger">Danger</Button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button shape="pill">Pill CTA</Button>
        <Button variant="juniper" shape="pill" icon="video">
          Join Session
        </Button>
        <Button variant="secondary" iconAfter="arrow-right">
          Next Step
        </Button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Button variant="primary" loading>
          Saving...
        </Button>
        <Button variant="secondary" loading>
          Loading
        </Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </div>
    </div>
  ),
}

export const PatientIntentMapping: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
      <Button variant="ghost" shape="pill" fullWidth>Ghost intent</Button>
      <Button variant="quiet" shape="pill" fullWidth>Outline intent</Button>
      <Button variant="primary" shape="pill" fullWidth>Primary intent</Button>
      <Button variant="tertiary" shape="pill" fullWidth>Quiet intent</Button>
      <Button variant="juniper" shape="pill" fullWidth>Secondary intent</Button>
    </div>
  ),
}
