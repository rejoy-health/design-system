import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { PasswordRequirements } from './PasswordRequirements'

describe('PasswordRequirements', () => {
  it('renders all rule labels', () => {
    render(
      <DesignSystemProvider>
        <PasswordRequirements
          rules={[
            { id: 'len', label: 'At least 8 characters', passed: true },
            { id: 'num', label: 'One number', passed: false },
          ]}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('At least 8 characters')).toBeTruthy()
    expect(screen.getByText('One number')).toBeTruthy()
  })
})
