import type { ReactNode } from 'react'
import { Spinner, Text, View, XStack, styled } from 'tamagui'
import { Card } from '../../components/Card'

const TableWrapper = styled(View, {
  name: 'DataTableWrapper',
  width: '100%',
  overflow: 'scroll',
})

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

      <TableWrapper>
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
          <View render="table" width="100%" style={{ borderCollapse: 'collapse' }}>
            <View render="thead">
              <View
                render="tr"
                borderBottomWidth={1}
                borderBottomColor="borderColorSubtle"
              >
                {columns.map((col) => (
                  <View
                    key={col.key}
                    render="th"
                    paddingHorizontal="$4"
                    paddingVertical="$3"
                    style={{ textAlign: col.align ?? 'left' }}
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
                  </View>
                ))}
              </View>
            </View>
            <View render="tbody">
              {rows.map((row, idx) => (
                <View
                  key={getRowKey(row)}
                  render="tr"
                  borderBottomWidth={idx === rows.length - 1 ? 0 : 1}
                  borderBottomColor="borderColorSubtle"
                >
                  {columns.map((col) => (
                    <View
                      key={col.key}
                      render="td"
                      paddingHorizontal="$4"
                      paddingVertical={14}
                      style={{
                        textAlign: col.align ?? 'left',
                        verticalAlign: 'middle',
                      }}
                    >
                      {col.render(row)}
                    </View>
                  ))}
                </View>
              ))}
            </View>
          </View>
        )}
      </TableWrapper>

      {footer}
    </Card>
  )
}
