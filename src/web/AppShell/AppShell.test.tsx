import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { AppShell } from './AppShell'

describe('AppShell', () => {
  it('renders sidebar items, topbar slots, and main content', () => {
    const onSelect = vi.fn()

    render(
      <DesignSystemProvider>
        <AppShell
          mobileNavOpen={false}
          onMobileNavOpen={() => {}}
          onMobileNavClose={() => {}}
          topbarLeading={<span>Today</span>}
          topbarTrailing={<span>UTC</span>}
          sidebar={{
            items: [
              { id: 'home', label: 'Home', icon: 'home', active: true, onSelect },
              { id: 'groups', label: 'Groups', icon: 'layers', onSelect },
            ],
          }}
        >
          <div>Main content</div>
        </AppShell>
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Today')).toBeTruthy()
    expect(screen.getByText('UTC')).toBeTruthy()
    expect(screen.getByText('Main content')).toBeTruthy()
    fireEvent.click(screen.getByText('Groups'))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
