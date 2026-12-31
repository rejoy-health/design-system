import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Icon, ICON_NAMES } from './Icon'
import { CUSTOM_ICON_GEOMETRY, CUSTOM_ICON_NAMES } from './CustomIconGeometry'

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
  it('renders every supported icon synchronously', () => {
    const { container } = render(<DesignSystemProvider>{ICON_NAMES.map(name =>
      <Icon key={name} name={name} color="juniper" />)}</DesignSystemProvider>)
    expect(container.querySelectorAll('svg')).toHaveLength(ICON_NAMES.length)
    expect(Array.from(container.querySelectorAll('svg')).every(svg => svg.getAttribute('aria-hidden') === 'true')).toBe(true)
  })
  it('preserves all 105 standard and 20 Re:Joy-specific icons', () => {
    expect(ICON_NAMES).toHaveLength(125)
    expect(new Set(ICON_NAMES).size).toBe(125)
    expect(CUSTOM_ICON_NAMES).toHaveLength(20)
  })
  it('renders vetted custom geometry, size and semantic stroke without network assets', () => {
    const { container } = render(<DesignSystemProvider>{CUSTOM_ICON_NAMES.map(name =>
      <Icon key={name} name={name} size="lg" color="juniper" />)}</DesignSystemProvider>)
    const svgs = Array.from(container.querySelectorAll('svg'))
    CUSTOM_ICON_NAMES.forEach((name,index) => {
      const svg = svgs[index]!
      expect(svg.getAttribute('viewBox')).toBe('0 0 24 24')
      expect(svg.getAttribute('width')).toBe('24')
      expect(svg.getAttribute('stroke-width')).toBe('1.75')
      expect(svg.getAttribute('stroke-linecap')).toBe('round')
      expect(svg.getAttribute('stroke-linejoin')).toBe('round')
      expect(svg.getAttribute('stroke')?.toUpperCase()).toBe('#1F4D4A')
      expect(svg.children.length).toBe(CUSTOM_ICON_GEOMETRY[name].length)
      CUSTOM_ICON_GEOMETRY[name].forEach((shape,i) => {
        expect(svg.children[i]!.tagName.toLowerCase()).toBe(shape.kind)
        for (const [key,value] of Object.entries(shape)) {
          if (key !== 'kind') expect(svg.children[i]!.getAttribute(key)).toBe(value)
        }
      })
    })
  })
})
