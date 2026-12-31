import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Avatar } from './Avatar'

describe('Avatar', () => {
  it('renders initials and exposes img role when name is provided', () => {
    render(
      <DesignSystemProvider>
        <Avatar initials="MT" name="Maya Tal" />
      </DesignSystemProvider>,
    )

    const avatar = screen.getByRole('img', { name: 'Maya Tal' })
    expect(avatar.textContent).toBe('MT')
  })

  it('retains all four named size variants and accessible labels', () => {
    render(<DesignSystemProvider>{(['sm', 'md', 'lg', 'xl'] as const).map(size =>
      <Avatar key={size} initials="AB" size={size} name={'Avatar ' + size} />)}
    </DesignSystemProvider>)
    for (const size of ['sm', 'md', 'lg', 'xl']) {
      expect(screen.getByRole('img', {name: 'Avatar ' + size}).textContent).toBe('AB')
    }
  })

  it('hides decorative avatar from screen readers when name is omitted', () => {
    render(
      <DesignSystemProvider>
        <Avatar initials="DO" size="sm" tone="sage" data-testid="decorative-avatar" />
      </DesignSystemProvider>,
    )

    const avatar = screen.getByTestId('decorative-avatar')
    expect(avatar.getAttribute('aria-hidden')).toBe('true')
    expect(avatar.textContent).toBe('DO')
  })
})
