import type {Meta,StoryObj} from '@storybook/react'
import { AudioWaveform } from './AudioWaveform'
const meta:Meta<typeof AudioWaveform>={title:'Components/AudioWaveform',component:AudioWaveform};export default meta
type Story=StoryObj<typeof AudioWaveform>
export const Default:Story={render:()=><AudioWaveform playing bars={10}/>}
