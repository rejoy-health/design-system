import {YStack,Text} from 'tamagui'
import type {DefinitionListProps} from './DefinitionList.types'
export type {DefinitionListProps,FactItem} from './DefinitionList.types'
export function DefinitionList({items}:DefinitionListProps){
 return <YStack gap="$4">{items.map(i=><YStack key={i.id} minWidth={0}><Text fontFamily="$body" fontSize="$sm" color="colorMuted">{i.label}</Text><YStack marginTop={2}>{typeof i.value==="string"||typeof i.value==="number"?<Text fontFamily="$body" fontSize="$md" fontWeight="500" color="color">{i.value}</Text>:i.value}</YStack></YStack>)}</YStack>
}
