import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Drawer, KeyValueList } from './Drawer'

describe('Drawer & KeyValueList', () => {
  it('renders open drawer with title, key-value items, and close action', () => {
    const onClose = vi.fn()

    render(
      <DesignSystemProvider>
        <Drawer open={true} title="Dev tools" icon="wrench" onClose={onClose}>
          <KeyValueList
            items={[
              { label: 'Role', value: 'admin' },
              { label: 'UID', value: 'uid-123' },
            ]}
          />
        </Drawer>
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Dev tools')).toBeTruthy()
    expect(screen.getByText('Role')).toBeTruthy()
    expect(screen.getByText('admin')).toBeTruthy()
    fireEvent.click(screen.getByLabelText('Close drawer'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
