import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Toggle } from './Toggle'

function renderWithProvider(ui: React.ReactElement) {
  return render(<DesignSystemProvider>{ui}</DesignSystemProvider>)
}

describe('Toggle', () => {
  it('renders role="switch" with aria-checked state', () => {
    renderWithProvider(
      <Toggle checked={true} onChange={vi.fn()} label="Enable alerts" />,
    )

    const switchEl = screen.getByRole('switch')
    expect(switchEl.getAttribute('aria-checked')).toBe('true')
    expect(switchEl.getAttribute('aria-label')).toBe('Enable alerts')
  })

  it('calls onChange with toggled boolean on click', () => {
    const onChange = vi.fn()
    renderWithProvider(
      <Toggle checked={false} onChange={onChange} label="Sound" />,
    )

    const switchEl = screen.getByRole('switch')
    expect(switchEl.getAttribute('aria-checked')).toBe('false')

    fireEvent.click(switchEl)
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('respects disabled state and ignores clicks', () => {
    const onChange = vi.fn()
    renderWithProvider(
      <Toggle checked={true} onChange={onChange} label="Locked" disabled />,
    )

    const switchEl = screen.getByRole('switch')
    expect(switchEl.getAttribute('aria-checked')).toBe('true')
    expect(switchEl.getAttribute('aria-disabled')).toBe('true')

    fireEvent.click(switchEl)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('prefers labelledBy over label', () => {
    renderWithProvider(
      <div>
        <span id="external-label">External setting</span>
        <Toggle checked={false} onChange={vi.fn()} labelledBy="external-label" label="Ignored" />
      </div>,
    )

    const switchEl = screen.getByRole('switch')
    expect(switchEl.getAttribute('aria-labelledby')).toBe('external-label')
    expect(switchEl.getAttribute('aria-label')).toBeNull()
  })
})
