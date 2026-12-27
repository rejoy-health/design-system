import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { PageHeader } from './PageHeader'

describe('PageHeader', () => {
  it('renders eyebrow, h1 title, description, and invokes onBack', () => {
    const onBack = vi.fn()
    render(
      <DesignSystemProvider>
        <PageHeader
          eyebrow="Directory"
          title="Users"
          description="Manage team access"
          onBack={onBack}
          backLabel="Back to home"
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Directory')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1, name: 'Users' })).toBeTruthy()
    expect(screen.getByText('Manage team access')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Back to home' }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
