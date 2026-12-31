import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { ReadMore } from './ReadMore'

function renderWithProvider(ui: React.ReactElement) {
  return render(<DesignSystemProvider>{ui}</DesignSystemProvider>)
}

describe('ReadMore', () => {
  it('renders default collapsed label', () => {
    renderWithProvider(
      <ReadMore>
        Additional hidden explanation
      </ReadMore>,
    )

    expect(screen.getByText('Read more')).toBeTruthy()
    expect(screen.queryByText('Additional hidden explanation')).toBeNull()
  })

  it('toggles to lessLabel and reveals body on click', () => {
    renderWithProvider(
      <ReadMore label="Learn more" lessLabel="Close info">
        Detailed breakdown of clinical methodology.
      </ReadMore>,
    )

    const trigger = screen.getByRole('button')
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByText('Learn more')).toBeTruthy()

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Close info')).toBeTruthy()
    expect(screen.getByText('Detailed breakdown of clinical methodology.')).toBeTruthy()

    fireEvent.click(trigger)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByText('Learn more')).toBeTruthy()
    expect(screen.queryByText('Detailed breakdown of clinical methodology.')).toBeNull()
  })
})
