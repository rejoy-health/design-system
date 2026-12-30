import type { ReactNode } from 'react'
import { Spinner, Text, View, XStack, useTheme } from 'tamagui'
import { Card } from '../../components/Card'

export interface DataTableColumn<T> {
  key: string
  header: string
  align?: 'left' | 'right'
  render: (row: T) => ReactNode
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[]
  rows: readonly T[]
  getRowKey: (row: T) => string
  toolbar?: ReactNode
  footer?: ReactNode
  loading?: boolean
  emptyMessage?: string
}

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  toolbar,
  footer,
  loading = false,
  emptyMessage = 'No records found.',
}: DataTableProps<T>) {
  const theme = useTheme()
  const borderSubtle = theme.borderColorSubtle?.val

  return (
    <Card padding="none" overflow="hidden">
      {toolbar ? (
        <XStack
          flexWrap="wrap"
          alignItems="center"
          gap="$3"
          padding="$4"
          borderBottomWidth={1}
          borderBottomColor="borderColorSubtle"
        >
          {toolbar}
        </XStack>
      ) : null}

      <div style={{ width: '100%', overflowX: 'auto' }}>
        {loading && rows.length === 0 ? (
          <View alignItems="center" justifyContent="center" paddingVertical="$8">
            <Spinner size="small" color="colorMuted" />
          </View>
        ) : rows.length === 0 ? (
          <View alignItems="center" justifyContent="center" paddingVertical="$8" paddingHorizontal="$4">
            <Text fontFamily="$body" fontSize="$sm" lineHeight="$sm" color="$colorMuted">
              {emptyMessage}
            </Text>
          </View>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${borderSubtle}` }}>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    style={{
                      padding: '12px 16px',
                      textAlign: col.align ?? 'left',
                    }}
                  >
                    <Text
                      fontFamily="$body"
                      fontSize="$xs"
                      lineHeight="$xs"
                      fontWeight="500"
                      textTransform="uppercase"
                      letterSpacing={0.6}
                      color="$colorMuted"
                    >
                      {col.header}
                    </Text>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={getRowKey(row)}
                  style={{
                    borderBottom:
                      idx === rows.length - 1 ? 'none' : `1px solid ${borderSubtle}`,
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      style={{
                        padding: '14px 16px',
                        textAlign: col.align ?? 'left',
                        verticalAlign: 'middle',
                      }}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {footer}
    </Card>
  )
}
