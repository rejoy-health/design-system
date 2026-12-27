import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Tabs } from './Tabs'

describe('Tabs', () => {
  it('renders tabs with counts and calls onChange when selected', () => {
    const onChange = vi.fn()
    render(
      <DesignSystemProvider>
        <Tabs
          ariaLabel="Sections"
          items={[
            { id: 'users', label: 'Users', count: 14 },
            { id: 'invites', label: 'Invitations', count: 3 },
          ]}
          value="users"
          onChange={onChange}
        />
      </DesignSystemProvider>,
    )

    const usersTab = screen.getByRole('tab', { name: /Users/ })
    const invitesTab = screen.getByRole('tab', { name: /Invitations/ })
    expect(usersTab.getAttribute('aria-selected')).toBe('true')
    expect(invitesTab.getAttribute('aria-selected')).toBe('false')

    fireEvent.click(invitesTab)
    expect(onChange).toHaveBeenCalledWith('invites')
  })
})
