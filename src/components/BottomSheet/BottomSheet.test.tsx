import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { BottomSheet } from './BottomSheet'
import { Text } from 'tamagui'
describe('BottomSheet', () => {
  it('renders controlled title, description and explicit close', () => {
   const onClose=vi.fn()
   render(<DesignSystemProvider><BottomSheet open title="Details" description="Supporting text" onClose={onClose} draggable={false}><Text>Body</Text></BottomSheet></DesignSystemProvider>)
   expect(screen.getByText('Details')).toBeTruthy()
   expect(screen.getByText('Supporting text')).toBeTruthy()
   expect(screen.getByText('Body')).toBeTruthy()
   fireEvent.click(screen.getByRole('button',{name:'Close'}))
   expect(onClose).toHaveBeenCalledTimes(1)
  })
})
