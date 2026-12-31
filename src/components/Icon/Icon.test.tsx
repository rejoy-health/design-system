import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Icon, ICON_NAMES } from './Icon'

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
  it('renders every supported standard icon synchronously', () => {
    const { container } = render(<DesignSystemProvider>{ICON_NAMES.map(name =>
      <Icon key={name} name={name} color="juniper" />)}</DesignSystemProvider>)
    expect(container.querySelectorAll('svg')).toHaveLength(ICON_NAMES.length)
    expect(Array.from(container.querySelectorAll('svg')).every(svg => svg.getAttribute('aria-hidden') === 'true')).toBe(true)
  })
})
