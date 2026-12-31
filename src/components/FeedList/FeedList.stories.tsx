import type { Meta, StoryObj } from '@storybook/react'
import { Text, YStack } from 'tamagui'
import { FeedList, FeedItem, FeedItemLabel, FeedGroup } from './FeedList'
const meta: Meta<typeof FeedList> = { title: 'Components/FeedList', component: FeedList }
export default meta
type Story = StoryObj<typeof FeedList>
export const Default: Story = { render: () => <YStack width={360}>
  <FeedGroup label="Today"><FeedList inset>
    <FeedItem><FeedItemLabel>Update</FeedItemLabel><Text>Example activity</Text></FeedItem>
    <FeedItem><FeedItemLabel dotColor="juniper">Reminder</FeedItemLabel><Text>Second example</Text></FeedItem>
    <FeedItem emphasis><FeedItemLabel>Highlighted</FeedItemLabel><Text>Third example</Text></FeedItem>
  </FeedList></FeedGroup>
</YStack> }
