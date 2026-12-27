import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Button } from './Button'

describe('Button', () => {
  it('renders label and triggers onPress', () => {
    const onPress = vi.fn()
    render(
      <DesignSystemProvider>
        <Button onPress={onPress}>Save</Button>
      </DesignSystemProvider>,
    )

    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText('Save')).toBeTruthy()
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('blocks onPress when disabled or loading', () => {
    const onPress = vi.fn()
    const { rerender } = render(
      <DesignSystemProvider>
        <Button disabled onPress={onPress}>
          Save
        </Button>
      </DesignSystemProvider>,
    )

    fireEvent.click(screen.getByRole('button'))
    expect(onPress).not.toHaveBeenCalled()

    rerender(
      <DesignSystemProvider>
        <Button loading onPress={onPress}>
          Save
        </Button>
      </DesignSystemProvider>,
    )

    fireEvent.click(screen.getByRole('button'))
    expect(onPress).not.toHaveBeenCalled()
    expect(screen.getByRole('button').getAttribute('aria-busy')).toBe('true')
  })

  it('does not leak React Native accessibility props onto the web DOM element', () => {
    render(
      <DesignSystemProvider>
        <Button>Save</Button>
      </DesignSystemProvider>,
    )

    const button = screen.getByRole('button')
    expect(button.hasAttribute('accessible')).toBe(false)
    expect(button.hasAttribute('accessibilityRole')).toBe(false)
    expect(button.hasAttribute('accessibilityLabel')).toBe(false)
    expect(button.hasAttribute('accessibilityState')).toBe(false)
  })
})
