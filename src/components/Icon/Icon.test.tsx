import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders an SVG icon with aria-hidden by default', () => {
    const { container } = render(
      <DesignSystemProvider>
        <Icon name="check" size="md" color="juniper" />
      </DesignSystemProvider>,
    )

    const svg = container.querySelector('svg')
    expect(svg).toBeTruthy()
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
  })
})
