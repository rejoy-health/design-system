import { render,screen,fireEvent } from '@testing-library/react'
import { describe,expect,it,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { RatingScale } from './RatingScale'
describe('RatingScale',()=>{it('zero is rated, not null; labels endpoints and supports clear',()=>{
 const change=vi.fn()
 render(<DesignSystemProvider><RatingScale name="example" legend="Rating" value={0} previous={7} onChange={change}/></DesignSystemProvider>)
 expect(screen.getAllByRole('radio')).toHaveLength(11)
 expect(screen.getByRole('radio',{name:'0, Not at all'}).getAttribute('aria-checked')).toBe('true')
 expect(screen.getByText('Earlier: 7')).toBeTruthy()
 fireEvent.click(screen.getByRole('radio',{name:'10, Completely'}));expect(change).toHaveBeenCalledWith(10)
 fireEvent.click(screen.getByRole('button',{name:'Clear'}));expect(change).toHaveBeenCalledWith(null)
})})
