import type {Meta,StoryObj} from '@storybook/react'
import { PageDots } from './PageDots'
const meta:Meta<typeof PageDots>={title:'Components/PageDots',component:PageDots};export default meta
type Story=StoryObj<typeof PageDots>
export const Default:Story={render:()=><PageDots count={4} index={1}/>}
