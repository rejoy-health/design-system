import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Sidebar } from './Sidebar'

describe('Sidebar', () => {
  it('renders navigation items with active state and calls onSelect', () => {
    const onSelect = vi.fn()
    render(
      <DesignSystemProvider>
        <Sidebar
          items={[
            { id: 'home', label: 'Home', active: true },
            { id: 'users', label: 'Users', onSelect },
          ]}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Home' }).getAttribute('aria-current')).toBe('page')

    fireEvent.click(screen.getByRole('button', { name: 'Users' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
