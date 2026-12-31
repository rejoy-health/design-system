import { useState } from 'react'
import type { Meta,StoryObj } from '@storybook/react'
import { OptionList,PillChoice } from './OptionList'
import { YStack } from 'tamagui'
const meta:Meta<typeof OptionList>={title:'Components/OptionList',component:OptionList};export default meta
type Story=StoryObj<typeof OptionList>
function Demo(){const [value,setValue]=useState('a');const [pill,setPill]=useState('Short');return <YStack gap="$4" width={360}><OptionList options={[{value:'a',label:'First',detail:'Example detail'},{value:'b',label:'Second',detail:'Another example'}]} label="Choices" value={value} onChange={setValue}/><PillChoice options={['Short','Medium','Long']} value={pill} label="Pills" onChange={setPill}/></YStack>}
export const Default:Story={render:()=> <Demo/>}
