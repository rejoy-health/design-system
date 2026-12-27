import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Alert } from './Alert'

describe('Alert', () => {
  it('renders error and success tones with matching ARIA roles', () => {
    render(
      <DesignSystemProvider>
        <Alert tone="error">Something went wrong</Alert>
        <Alert tone="success">Saved successfully</Alert>
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('alert').textContent).toContain('Something went wrong')
    expect(screen.getByRole('status').textContent).toContain('Saved successfully')
  })

  it('invokes onDismiss when dismiss button is pressed', () => {
    const onDismiss = vi.fn()
    render(
      <DesignSystemProvider>
        <Alert tone="calm" onDismiss={onDismiss}>
          Privacy notice
        </Alert>
      </DesignSystemProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })
})
