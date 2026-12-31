import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { StepProgress } from './StepProgress'

describe('StepProgress', () => {
  it('announces progress once and fills completed steps', () => {
    render(<DesignSystemProvider><StepProgress current={2} total={4} /></DesignSystemProvider>)
    expect(screen.getByRole('group', { name: 'Step 2 of 4' })).toBeTruthy()
    expect(screen.getAllByTestId('filled-step')).toHaveLength(2)
    expect(screen.getAllByTestId('unfilled-step')).toHaveLength(2)
  })
  it('handles completed and invalid stages safely', () => {
    const { rerender } = render(<DesignSystemProvider><StepProgress current={9} total={4} /></DesignSystemProvider>)
    expect(screen.getByRole('group', { name: 'Step 4 of 4' })).toBeTruthy()
    rerender(<DesignSystemProvider><StepProgress current={1} total={0} /></DesignSystemProvider>)
    expect(screen.queryByRole('group')).toBeNull()
  })
})
