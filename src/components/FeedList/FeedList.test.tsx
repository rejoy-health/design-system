import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { FeedList, FeedItem, FeedItemLabel, FeedGroup, getFeedRowMotion } from './FeedList'
describe('FeedList', () => {
  it('preserves ordered and listitem semantics and visible group/category labels', () => {
    render(<DesignSystemProvider><FeedGroup label="Today"><FeedList as="ol" inset>
      <FeedItem><FeedItemLabel>Note</FeedItemLabel>One</FeedItem>
      <FeedItem emphasis>Two</FeedItem><FeedItem>Three</FeedItem>
    </FeedList></FeedGroup></DesignSystemProvider>)
    expect(screen.getByRole('list').tagName).toBe('OL')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText('Today')).toBeTruthy()
    expect(screen.getByText('Note')).toBeTruthy()
  })
  it('supports default unordered list and safe reduced motion descriptor', () => {
    render(<DesignSystemProvider><FeedList><FeedItem>Item</FeedItem></FeedList></DesignSystemProvider>)
    expect(screen.getByRole('list').tagName).toBe('UL')
    expect(getFeedRowMotion().durationMs).toBe(0)
    expect(getFeedRowMotion().initial).toBe(false)
    expect(getFeedRowMotion(false).durationMs).toBe(210)
    expect(getFeedRowMotion(false).initial).toEqual({ opacity: 0, y: 6 })
  })
})
