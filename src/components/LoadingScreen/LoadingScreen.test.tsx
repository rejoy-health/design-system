import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { LoadingScreen } from './LoadingScreen'

describe('LoadingScreen', () => {
  it('renders status region, wordmark, subtitle, and status text', () => {
    render(
      <DesignSystemProvider>
        <LoadingScreen
          subtitle="A gentler way forward."
          statusText="Signing you in..."
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('status')).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Re:Joy' })).toBeTruthy()
    expect(screen.getByText('A gentler way forward.')).toBeTruthy()
    expect(screen.getByText('Signing you in...')).toBeTruthy()
  })
})
