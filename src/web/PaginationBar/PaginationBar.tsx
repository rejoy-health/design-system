import { Text, XStack } from 'tamagui'
import { Button } from '../../components/Button'
import { Select } from '../../components/Select'

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50] as const

export interface PaginationBarProps {
  pageNumber: number
  pageSize?: number
  itemCount?: number
  total?: number
  hasPrev: boolean
  hasNext: boolean
  loading?: boolean
  pageSizeOptions?: readonly number[]
  onPrev: () => void
  onNext: () => void
  onPageSizeChange?: (size: number) => void
}

export function PaginationBar({
  pageNumber,
  pageSize = 20,
  itemCount,
  total,
  hasPrev,
  hasNext,
  loading = false,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  onPrev,
  onNext,
  onPageSizeChange,
}: PaginationBarProps) {
  const count = itemCount ?? 0
  const start = count === 0 ? 0 : (pageNumber - 1) * pageSize + 1
  const end = count === 0 ? 0 : start + count - 1

  const summary =
    total !== undefined
      ? count === 0
        ? `0 of ${total}`
        : `Showing ${start}–${end} of ${total}`
      : `Page ${pageNumber}`

  return (
    <XStack
      flexWrap="wrap"
      alignItems="center"
      justifyContent="space-between"
      gap="$3"
      paddingHorizontal="$4"
      paddingVertical="$3"
      borderTopWidth={1}
      borderTopColor="borderColorSubtle"
    >
      <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="$colorMuted">
        {summary}
      </Text>

      <XStack alignItems="center" gap="$2">
        {onPageSizeChange ? (
          <XStack alignItems="center" gap="$2">
            <Text fontFamily="$body" fontSize="$xs" lineHeight="$xs" color="$colorMuted">
              Rows
            </Text>
            <Select
              aria-label="Rows per page"
              value={String(pageSize)}
              disabled={loading}
              onValueChange={(val) => onPageSizeChange(Number(val))}
              options={pageSizeOptions.map((size) => ({
                value: String(size),
                label: String(size),
              }))}
            />
          </XStack>
        ) : null}

        <Button
          variant="quiet"
          size="sm"
          icon="chevron-left"
          disabled={!hasPrev || loading}
          onPress={onPrev}
        >
          Previous
        </Button>
        <Button
          variant="quiet"
          size="sm"
          iconAfter="chevron-right"
          disabled={!hasNext || loading}
          onPress={onNext}
        >
          Next
        </Button>
      </XStack>
    </XStack>
  )
}
