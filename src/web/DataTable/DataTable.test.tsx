import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { DataTable } from './DataTable'

interface Row {
  id: string
  name: string
}

describe('DataTable', () => {
  it('renders columns, rows, toolbar, and footer', () => {
    const rows: Row[] = [
      { id: '1', name: 'Anxiety Group' },
      { id: '2', name: 'Postpartum Circle' },
    ]

    render(
      <DesignSystemProvider>
        <DataTable
          rows={rows}
          getRowKey={(r) => r.id}
          toolbar={<span>Filter bar</span>}
          footer={<span>Footer bar</span>}
          columns={[
            { key: 'name', header: 'Group', render: (r) => <span>{r.name}</span> },
          ]}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Filter bar')).toBeTruthy()
    expect(screen.getByText('Group')).toBeTruthy()
    expect(screen.getByText('Anxiety Group')).toBeTruthy()
    expect(screen.getByText('Postpartum Circle')).toBeTruthy()
    expect(screen.getByText('Footer bar')).toBeTruthy()
  })

  it('renders empty message when rows are empty', () => {
    render(
      <DesignSystemProvider>
        <DataTable<Row>
          rows={[]}
          getRowKey={(r) => r.id}
          emptyMessage="Nothing here."
          columns={[{ key: 'name', header: 'Group', render: (r) => r.name }]}
        />
      </DesignSystemProvider>,
    )

    expect(screen.getByText('Nothing here.')).toBeTruthy()
  })
})
