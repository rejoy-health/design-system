import type {Meta,StoryObj} from '@storybook/react'
import { ActionMenu } from './ActionMenu'
const meta:Meta<typeof ActionMenu>={title:'Components/ActionMenu',component:ActionMenu};export default meta
type Story=StoryObj<typeof ActionMenu>
export const Default:Story={render:()=><ActionMenu items={[{id:"a",label:"First",onSelect:()=>{}}]}/>}
