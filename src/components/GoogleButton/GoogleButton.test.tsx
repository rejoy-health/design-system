import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { GoogleButton } from './GoogleButton'

describe('GoogleButton', () => {
  it('renders label and triggers onPress', () => {
    const onPress = vi.fn()
    render(
      <DesignSystemProvider>
        <GoogleButton onPress={onPress} />
      </DesignSystemProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
