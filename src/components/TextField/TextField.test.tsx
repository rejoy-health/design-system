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

  it('associates helper and caller description for input and textarea', () => {
    render(<DesignSystemProvider>
      <TextField id="preferred" label="Preferred" hint="Helper" aria-describedby="extra" />
      <TextField id="details" label="Details" multiline error="Required" hint="Hidden hint" />
    </DesignSystemProvider>)
    expect(screen.getByLabelText('Preferred').getAttribute('aria-describedby')).toBe('extra preferred-hint')
    expect(screen.getByText('Helper').id).toBe('preferred-hint')
    expect(screen.getByLabelText('Details').getAttribute('aria-describedby')).toBe('details-error')
    expect(screen.getByRole('alert').id).toBe('details-error')
    expect(screen.queryByText('Hidden hint')).toBeNull()
  })

  it('keeps disabled secure field concealed', () => {
    render(<DesignSystemProvider><TextField label="Secret" secureTextEntry disabled /></DesignSystemProvider>)
    const toggle = screen.getByRole('button', { name: 'Show password' })
    expect(toggle.getAttribute('type')).toBe('button')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: 'Show password' })).toBeTruthy()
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
    expect(toggle.getAttribute('type')).toBe('button')
    expect(toggle.getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: 'Hide password' }).getAttribute('aria-pressed')).toBe('true')
  })
})
