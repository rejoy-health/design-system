import type {Meta,StoryObj} from '@storybook/react'
import { StatusTimeline } from './StatusTimeline'
const meta:Meta<typeof StatusTimeline>={title:'Components/StatusTimeline',component:StatusTimeline};export default meta
type Story=StoryObj<typeof StatusTimeline>
export const Default:Story={render:()=><StatusTimeline steps={[{id:"a",label:"First",detail:"Completed",state:"done"},{id:"b",label:"Second",state:"now"},{id:"c",label:"Third",state:"problem"},{id:"d",label:"Fourth",state:"later"}]}/>}
