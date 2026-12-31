import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Text, YStack } from 'tamagui'
import { Button } from '../Button'
import { BottomSheet } from './BottomSheet'
const meta: Meta<typeof BottomSheet>={title:'Components/BottomSheet',component:BottomSheet}
export default meta
type Story=StoryObj<typeof BottomSheet>
function Demo({tall=false}:{tall?:boolean}) { const [open,setOpen]=useState(false)
 return <YStack><Button onPress={()=>setOpen(true)}>Open sheet</Button><BottomSheet open={open} onClose={()=>setOpen(false)} title="Details" description="Example sheet" size={tall?'tall':'auto'}><Text>Content</Text></BottomSheet></YStack> }
export const Default: Story={render:()=> <Demo/>}
export const Tall: Story={render:()=> <Demo tall/>}
