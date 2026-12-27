import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Wordmark } from './Wordmark'

describe('Wordmark', () => {
  it('renders accessible Re:Joy wordmark with SVG mark', () => {
    const { container } = render(
      <DesignSystemProvider>
        <Wordmark />
      </DesignSystemProvider>,
    )

    expect(screen.getByRole('img', { name: 'Re:Joy' })).toBeTruthy()
    expect(container.querySelector('svg')).toBeTruthy()
  })
})
