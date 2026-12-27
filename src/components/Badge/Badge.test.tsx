import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders label and optional icon across variants', () => {
    const { container } = render(
      <DesignSystemProvider>
        <Badge variant="sage" icon="check">
          Active
        </Badge>
        <Badge variant="error">Cancelled</Badge>
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Active')).toBeTruthy()
    expect(screen.getByText('Cancelled')).toBeTruthy()
    expect(container.querySelector('svg')).toBeTruthy()
  })
})
