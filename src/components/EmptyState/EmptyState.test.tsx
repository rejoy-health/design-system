import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('renders title, description, and triggers action', () => {
    const onPress = vi.fn()
    render(
      <DesignSystemProvider>
        <EmptyState
          icon="calendar"
          title="No sessions yet"
          description="Check back later."
          action={{ label: 'Refresh', onPress }}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('No sessions yet')).toBeTruthy()
    expect(screen.getByText('Check back later.')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
