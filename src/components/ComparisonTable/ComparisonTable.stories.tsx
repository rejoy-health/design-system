import type {Meta,StoryObj} from '@storybook/react'
import { ComparisonTable } from './ComparisonTable'
const meta:Meta<typeof ComparisonTable>={title:'Components/ComparisonTable',component:ComparisonTable};export default meta
type Story=StoryObj<typeof ComparisonTable>
export const Default:Story={render:()=><ComparisonTable rows={[{id:"a",label:"Setting",prior:"Old",proposed:"New"},{id:"b",label:"Option",prior:"A",proposed:"B"}]}/>}
