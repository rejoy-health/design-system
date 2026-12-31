import { useState } from 'react'
import type { Meta,StoryObj } from '@storybook/react'
import { RatingScale,type RatingValue } from './RatingScale'
import { YStack } from 'tamagui'
const meta:Meta<typeof RatingScale>={title:'Components/RatingScale',component:RatingScale};export default meta
type Story=StoryObj<typeof RatingScale>
function Demo(){const [v,setV]=useState<RatingValue>(null);return <YStack width={400}><RatingScale name="example" legend="Example rating" value={v} previous={4} onChange={setV}/></YStack>}
export const Default:Story={render:()=> <Demo/>}
