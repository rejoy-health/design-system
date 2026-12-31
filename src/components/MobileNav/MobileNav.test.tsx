import { render,screen,fireEvent } from '@testing-library/react'
import { describe,expect,it,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { MobileNav } from './MobileNav'
describe('MobileNav',()=>{it('navigates only inactive enabled items and marks current page',()=>{
 const onNavigate=vi.fn()
 render(<DesignSystemProvider><MobileNav items={[{id:'a',label:'A',icon:'home'},{id:'b',label:'B',icon:'users'},{id:'c',label:'C',disabled:true}]} active="a" onNavigate={onNavigate}/></DesignSystemProvider>)
 expect(screen.getByRole('navigation',{name:'Primary'})).toBeTruthy()
 expect(screen.getByRole('button',{name:'A'}).getAttribute('aria-current')).toBe('page')
 fireEvent.click(screen.getByRole('button',{name:'A'}));fireEvent.click(screen.getByRole('button',{name:'C'}))
 expect(onNavigate).not.toHaveBeenCalled()
 fireEvent.click(screen.getByRole('button',{name:'B'})); expect(onNavigate).toHaveBeenCalledWith('b')
})})
