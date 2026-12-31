import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '../Button'
import { SectionHeading } from './SectionHeading'

const meta: Meta<typeof SectionHeading> = {
  title: 'Components/SectionHeading',
  component: SectionHeading,
  args: {
    title: 'Upcoming sessions',
    description: 'Scheduled group sessions for this cohort.',
    level: 2,
  },
}

export default meta
type Story = StoryObj<typeof SectionHeading>

export const Default: Story = {
  render: (args) => (
    <SectionHeading
      {...args}
      action={<Button variant="quiet" size="sm">Schedule</Button>}
    />
  ),
}

export const Contexts:Story={render:()=> <><SectionHeading title="Patient section" appearance="patient" size="md"/><SectionHeading title="Therapist section" appearance="therapist"/><SectionHeading title="Back-office panel" appearance="backoffice"/></>}
