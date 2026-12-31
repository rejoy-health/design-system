import type {Meta,StoryObj} from '@storybook/react'
import { ReactionBar } from './ReactionBar'
const meta:Meta<typeof ReactionBar>={title:'Components/ReactionBar',component:ReactionBar};export default meta
type Story=StoryObj<typeof ReactionBar>
export const Default:Story={render:()=><ReactionBar items={[{id:"a",label:"Star",glyph:"★",count:2,active:true},{id:"b",label:"Applause",glyph:"👏",count:1}]} onToggle={()=>{}}/>}
