import type {Meta,StoryObj} from '@storybook/react'
import { SegmentRibbon } from './SegmentRibbon'
const meta:Meta<typeof SegmentRibbon>={title:'Components/SegmentRibbon',component:SegmentRibbon};export default meta
type Story=StoryObj<typeof SegmentRibbon>
export const Default:Story={render:()=><SegmentRibbon parts={["juniper","mistSage",null,"coral"]} ariaLabel="Example segments"/>}
