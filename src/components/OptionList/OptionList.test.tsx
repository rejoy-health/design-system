import { render,screen,fireEvent } from '@testing-library/react'
import { describe,expect,it,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { OptionList,PillChoice } from './OptionList'
describe('OptionList',()=>{it('announces one choice and calls change',()=>{
 const change=vi.fn()
 render(<DesignSystemProvider><OptionList options={[{value:'a',label:'First',detail:'Detail'},{value:'b',label:'Second'}]} value="a" onChange={change} label="Choose"/></DesignSystemProvider>)
 expect(screen.getByRole('radiogroup',{name:'Choose'})).toBeTruthy()
 expect(screen.getByRole('radio',{name:'First'}).getAttribute('aria-checked')).toBe('true')
 fireEvent.click(screen.getByRole('radio',{name:'Second'}));expect(change).toHaveBeenCalledWith('b')
})
it('selected pill clears on activation',()=>{
 const change=vi.fn();render(<DesignSystemProvider><PillChoice options={['A','B']} value="A" onChange={change} label="Optional"/></DesignSystemProvider>)
 const btn=screen.getByRole('button',{name:'A'});expect(btn.getAttribute('aria-pressed')).toBe('true');fireEvent.click(btn);expect(change).toHaveBeenCalledWith('')
})})
