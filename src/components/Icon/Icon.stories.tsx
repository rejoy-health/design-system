import type { Meta, StoryObj } from '@storybook/react-vite'
import { ICON_NAMES, Icon } from './Icon'

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  argTypes: {
    name: { control: 'select', options: ICON_NAMES },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
  },
  args: {
    name: 'check',
    size: 'md',
    color: 'juniper',
  },
}

export default meta
type Story = StoryObj<typeof Icon>

export const Playground: Story = {}

export const Gallery: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
        gap: 12,
        maxWidth: 780,
      }}
    >
      {ICON_NAMES.map((name) => (
        <div
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            padding: 14,
            borderRadius: 12,
            background: '#FFFFFF',
            border: '1px solid rgba(174, 207, 193, 0.6)',
          }}
        >
          <Icon name={name} size="md" color="juniper" />
          <code style={{ fontSize: 11, color: '#0F1720' }}>{name}</code>
        </div>
      ))}
    </div>
  ),
}
