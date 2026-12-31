import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Disclosure } from './Disclosure'

function renderWithProvider(ui: React.ReactElement) {
  return render(<DesignSystemProvider>{ui}</DesignSystemProvider>)
}

describe('Disclosure', () => {
  it('renders label, count, and description', () => {
    renderWithProvider(
      <Disclosure label="Details" count={2} description="Additional info">
        <span>Hidden content</span>
      </Disclosure>,
    )

    expect(screen.getByText(/Details/)).toBeTruthy()
    expect(screen.getByText(/\(2\)/)).toBeTruthy()
    expect(screen.getByText('Additional info')).toBeTruthy()
    expect(screen.queryByText('Hidden content')).toBeNull()
  })

  it('toggles open state on press uncontrolled', () => {
    renderWithProvider(
      <Disclosure label="Toggle me">
        <span>Revealed content</span>
      </Disclosure>,
    )

    const trigger = screen.getByRole('button')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(trigger)
    expect(screen.getByText('Revealed content')).toBeTruthy()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')

    fireEvent.click(trigger)
    expect(screen.queryByText('Revealed content')).toBeNull()
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
  })

  it('handles controlled mode and onOpenChange', () => {
    const onOpenChange = vi.fn()
    const { rerender } = renderWithProvider(
      <Disclosure label="Controlled" open={false} onOpenChange={onOpenChange}>
        <span>Controlled body</span>
      </Disclosure>,
    )

    const trigger = screen.getByRole('button')
    fireEvent.click(trigger)
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByText('Controlled body')).toBeNull()

    rerender(
      <DesignSystemProvider>
        <Disclosure label="Controlled" open={true} onOpenChange={onOpenChange}>
          <span>Controlled body</span>
        </Disclosure>
      </DesignSystemProvider>,
    )
    expect(screen.getByText('Controlled body')).toBeTruthy()
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
  })
})
