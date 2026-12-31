import {YStack,Text} from 'tamagui'
import type {ComparisonTableProps} from './ComparisonTable.types'
export type {ComparisonTableProps,ComparisonRow} from './ComparisonTable.types'
export function ComparisonTable({rows,priorLabel='Now',nextLabel='After this change',label='Comparison'}:ComparisonTableProps){
 return <YStack accessibilityLabel={label}>{rows.map((r,i)=><YStack key={r.id} borderTopWidth={i?1:0} borderTopColor="borderColorSubtle" paddingHorizontal="$5" paddingVertical="$3"><Text fontFamily="$body" fontSize="$md" fontWeight="500" color="color" paddingBottom="$1">{r.label}</Text><Text fontFamily="$body" fontSize="$md" color="colorMuted">{priorLabel}: {r.prior}</Text><Text fontFamily="$body" fontSize="$md" color="colorHeading" fontWeight="500">{nextLabel}: {r.proposed}</Text></YStack>)}</YStack>
}
