import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { PageDots } from './PageDots'
describe('PageDots',()=>{it('handles neutral state',()=>{const {rerender}=render(<DesignSystemProvider><PageDots count={3} index={1}/></DesignSystemProvider>);expect(screen.getByRole('img',{name:'Part 2 of 3'})).toBeTruthy();rerender(<DesignSystemProvider><PageDots count={1} index={0}/></DesignSystemProvider>);expect(screen.queryByRole('img')).toBeNull()})})
