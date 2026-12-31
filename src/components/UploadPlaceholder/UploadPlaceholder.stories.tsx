import type {Meta,StoryObj} from '@storybook/react'
import { UploadPlaceholder } from './UploadPlaceholder'
const meta:Meta<typeof UploadPlaceholder>={title:'Components/UploadPlaceholder',component:UploadPlaceholder};export default meta
type Story=StoryObj<typeof UploadPlaceholder>
export const Default:Story={render:()=><UploadPlaceholder label="Choose file" onUpload={()=>{}}/>}
