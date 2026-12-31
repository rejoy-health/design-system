import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../index'
import { Wordmark } from './Wordmark'

describe('Wordmark', () => {
  it('renders brand mark and bespoke vector letterforms with accessible title', () => {
    const { container } = render(
      <DesignSystemProvider>
        <Wordmark />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('img', { name: 'Re:Joy' })).toBeTruthy()
    // 2 SVGs when showMark is true: 1 for brand mark, 1 for vector letterforms
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBe(2)

    // Brand mark SVG has 3 paths (outer arc, inner arc, coral dot)
    const brandMarkSvg = svgs[0]
    expect(brandMarkSvg).toBeDefined()
    const brandMarkPaths = brandMarkSvg?.querySelectorAll('path') ?? []
    expect(brandMarkPaths.length).toBe(3)

    // Wordmark lettering SVG has 2 paths (Re: ink, Joy coral)
    const letterSvg = svgs[1]
    expect(letterSvg).toBeDefined()
    const letterPaths = letterSvg?.querySelectorAll('path') ?? []
    expect(letterPaths.length).toBe(2)
  })

  it('renders without circular mark when showMark is false', () => {
    const { container } = render(
      <DesignSystemProvider>
        <Wordmark showMark={false} />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('img', { name: 'Re:Joy' })).toBeTruthy()
    // Only 1 SVG (the vector letterforms)
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBe(1)
    const letterSvg = svgs[0]
    expect(letterSvg).toBeDefined()
    const letterPaths = letterSvg?.querySelectorAll('path') ?? []
    expect(letterPaths.length).toBe(2)
  })

  it('supports custom accessible title and decorative mode', () => {
    const { rerender } = render(
      <DesignSystemProvider>
        <Wordmark title="Custom Brand" />
      </DesignSystemProvider>,
    )
    expect(screen.getByRole('img', { name: 'Custom Brand' })).toBeTruthy()

    rerender(
      <DesignSystemProvider>
        <Wordmark title="" />
      </DesignSystemProvider>,
    )
    expect(screen.queryByRole('img')).toBeNull()
  })
})
