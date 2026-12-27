import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Label } from './Label'

describe('Label', () => {
  it('renders text across tones and sizes', () => {
    render(
      <DesignSystemProvider>
        <Label size="sm" tone="muted">
          Helper text
        </Label>
        <Label size="lg" tone="danger">
          Required field
        </Label>
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Helper text')).toBeTruthy()
    expect(screen.getByText('Required field')).toBeTruthy()
  })
})
