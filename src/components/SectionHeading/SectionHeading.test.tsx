import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { SectionHeading } from './SectionHeading'

describe('SectionHeading', () => {
  it('renders heading, description, and action', () => {
    render(
      <DesignSystemProvider>
        <SectionHeading
          title="Members"
          description="Active group participants"
          action={<button type="button">Add</button>}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('heading', { level: 2, name: 'Members' })).toBeTruthy()
    expect(screen.getByText('Active group participants')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Add' })).toBeTruthy()
  })
})
