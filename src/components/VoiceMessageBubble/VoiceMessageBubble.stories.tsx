import type {Meta,StoryObj} from '@storybook/react'
import { VoiceMessageBubble } from './VoiceMessageBubble'
const meta:Meta<typeof VoiceMessageBubble>={title:'Components/VoiceMessageBubble',component:VoiceMessageBubble};export default meta
type Story=StoryObj<typeof VoiceMessageBubble>
export const Default:Story={render:()=><VoiceMessageBubble playing={false} duration="0:15" onTogglePlay={()=>{}}/>}
