import type {Meta,StoryObj} from '@storybook/react'
import { DefinitionList } from './DefinitionList'
const meta:Meta<typeof DefinitionList>={title:'Components/DefinitionList',component:DefinitionList};export default meta
type Story=StoryObj<typeof DefinitionList>
export const Default:Story={render:()=><DefinitionList items={[{id:"a",label:"Label",value:"Value"},{id:"b",label:"Second",value:"Other"}]}/>}
