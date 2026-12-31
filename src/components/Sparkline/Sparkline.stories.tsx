import type {Meta,StoryObj} from '@storybook/react'
import { Sparkline } from './Sparkline'
const meta:Meta<typeof Sparkline>={title:'Components/Sparkline',component:Sparkline};export default meta
type Story=StoryObj<typeof Sparkline>
export const Default:Story={render:()=><Sparkline points={[1,3,2,4]} max={5} ariaLabel="Example chart"/>}
