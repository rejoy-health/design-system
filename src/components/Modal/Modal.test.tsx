import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Modal } from './Modal'

describe('Modal', () => {
  it('supports additive full size, optional footer and scrollable content', () => {
    render(<DesignSystemProvider><Modal title="Large" size="full" onClose={()=>{}} scrollable footer="Footer">Body</Modal></DesignSystemProvider>)
    expect(screen.getByText('Large')).toBeTruthy()
    expect(screen.getByText('Body')).toBeTruthy()
    expect(screen.getByText('Footer')).toBeTruthy()
  })
  it('renders title, subtitle, and children when open and calls onClose', () => {
    const onClose = vi.fn()
    render(
      <DesignSystemProvider>
        <Modal
          open
          onClose={onClose}
          title="Edit member"
          subtitle="Update role and group assignment"
        >
          Form body
        </Modal>
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Edit member')).toBeTruthy()
    expect(screen.getByText('Update role and group assignment')).toBeTruthy()
    expect(screen.getByText('Form body')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
