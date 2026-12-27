import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Card } from './Card'

function renderWithProvider(ui: React.ReactElement) {
  return render(<DesignSystemProvider>{ui}</DesignSystemProvider>)
}

describe('Card', () => {
  it('renders children', () => {
    renderWithProvider(<Card>Session details</Card>)
    expect(screen.getByText('Session details')).toBeTruthy()
  })

  it('supports variant, padding, and interactive props', () => {
    renderWithProvider(
      <Card variant="hero" padding="lg" interactive data-testid="hero-card">
        Spotlight
      </Card>
    )
    expect(screen.getByTestId('hero-card').textContent).toContain('Spotlight')
  })
})
