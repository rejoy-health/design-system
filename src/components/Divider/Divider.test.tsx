import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Divider } from './Divider'

describe('Divider', () => {
  it('renders a plain divider and a labeled divider', () => {
    render(
      <DesignSystemProvider>
        <Divider />
        <Divider label="or with email" />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('or with email')).toBeTruthy()
  })
})
