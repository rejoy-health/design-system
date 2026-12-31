import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Eyebrow } from './Eyebrow'

describe('Eyebrow', () => {
  it('preserves web heading and form label semantics', () => {
    render(<DesignSystemProvider><Eyebrow as="h2" tone="juniper">Section</Eyebrow>
      <Eyebrow as="label" htmlFor="name" tone="juniper">Name</Eyebrow><input id="name" />
    </DesignSystemProvider>)
    expect(screen.getByRole('heading', { level: 2, name: 'Section' })).toBeTruthy()
    expect(screen.getByLabelText('Name')).toBeTruthy()
  })
})
