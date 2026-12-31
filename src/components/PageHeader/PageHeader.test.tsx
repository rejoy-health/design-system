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

  it('renders the compact back control with an accessible name and no visible label', () => {
    const onBack = vi.fn()
    render(
      <DesignSystemProvider>
        <PageHeader title="Help & settings" screen={{ align: 'left' }} onBack={onBack} />
      </DesignSystemProvider>,
    )
    const button = screen.getByRole('button', { name: 'Go back' })
    expect(button.textContent).toBe('')
    expect(screen.getByText('Help & settings')).toBeTruthy()
    fireEvent.click(button)
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('uses custom centre content and preserves trailing actions without a back control', () => {
    render(
      <DesignSystemProvider>
        <PageHeader
          title="Pick avatar"
          screen={{ tone: 'bare', content: <span>Step 2 of 2</span> }}
          actions={<button type="button">Skip</button>}
        />
      </DesignSystemProvider>,
    )
    expect(screen.getByText('Step 2 of 2')).toBeTruthy()
    expect(screen.queryByText('Pick avatar')).toBeNull()
    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Skip' })).toBeTruthy()
  })

  it('uses the provided back label on a live screen', () => {
    render(
      <DesignSystemProvider>
        <PageHeader title="Live session" screen={{ tone: 'live' }} onBack={() => {}} backLabel="Leave session" />
      </DesignSystemProvider>,
    )
    expect(screen.getByRole('button', { name: 'Leave session' })).toBeTruthy()
  })
})
