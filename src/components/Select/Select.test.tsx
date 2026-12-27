import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Select } from './Select'

describe('Select', () => {
  it('renders label, selected value, and error alert', () => {
    render(
      <DesignSystemProvider>
        <Select
          label="Role"
          options={[
            { value: 'clinician', label: 'Clinician' },
            { value: 'admin', label: 'Administrator' },
          ]}
          value="clinician"
          onValueChange={vi.fn()}
          error="Please pick a role"
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Role')).toBeTruthy()
    expect(screen.getByText('Clinician')).toBeTruthy()
    expect(screen.getByRole('alert').textContent).toBe('Please pick a role')
  })
})
