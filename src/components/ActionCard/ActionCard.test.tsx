import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { ActionCard } from './ActionCard'

describe('ActionCard', () => {
  it('renders title, badge, description, meta, and invokes action onPress', () => {
    const onPress = vi.fn()
    render(
      <DesignSystemProvider>
        <ActionCard
          title="Postpartum Circle"
          badge={{ label: 'Live', variant: 'juniper' }}
          description="Weekly peer session"
          meta="5:00 PM – 6:00 PM"
          action={{ label: 'Join session', onPress }}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Postpartum Circle')).toBeTruthy()
    expect(screen.getByText('Live')).toBeTruthy()
    expect(screen.getByText('Weekly peer session')).toBeTruthy()
    expect(screen.getByText('5:00 PM – 6:00 PM')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Join session' }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
