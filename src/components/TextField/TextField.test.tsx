import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { TextField } from './TextField'

describe('TextField', () => {
  it('associates label with input and calls onChangeText', () => {
    const onChangeText = vi.fn()
    render(
      <DesignSystemProvider>
        <TextField
          label="Preferred name"
          placeholder="Maya"
          hint="Visible to your group"
          onChangeText={onChangeText}
        />
      </DesignSystemProvider>,
    )

    const input = screen.getByLabelText('Preferred name')
    expect(screen.getByText('Visible to your group')).toBeTruthy()
    fireEvent.change(input, { target: { value: 'Maya' } })
    expect(onChangeText).toHaveBeenCalledWith('Maya')
  })

  it('renders error alert and password visibility toggle', () => {
    render(
      <DesignSystemProvider>
        <TextField
          label="Password"
          secureTextEntry
          error="Password is required"
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('alert').textContent).toBe('Password is required')
    const toggle = screen.getByRole('button', { name: 'Show password' })
    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeTruthy()
  })
})
