import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { PaginationBar } from './PaginationBar'

describe('PaginationBar', () => {
  it('renders range summary and triggers pagination callbacks', () => {
    const onPrev = vi.fn()
    const onNext = vi.fn()

    render(
      <DesignSystemProvider>
        <PaginationBar
          pageNumber={2}
          pageSize={20}
          itemCount={10}
          total={30}
          hasPrev={true}
          hasNext={false}
          onPrev={onPrev}
          onNext={onNext}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Showing 21–30 of 30')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    expect(onPrev).toHaveBeenCalledTimes(1)
  })
})
