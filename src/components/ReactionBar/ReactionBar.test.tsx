import { render,screen,fireEvent } from '@testing-library/react'
import { describe,it,expect,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { ReactionBar } from './ReactionBar'
describe('ReactionBar',()=>{it('handles neutral state',()=>{const toggle=vi.fn();render(<DesignSystemProvider><ReactionBar items={[{id:'a',glyph:'★',label:'Star',count:2,active:true}]} onToggle={toggle}/></DesignSystemProvider>);const b=screen.getByRole('button',{name:'Star, 2, selected'});expect(b.getAttribute('aria-pressed')).toBe('true');fireEvent.click(b);expect(toggle).toHaveBeenCalledWith('a')})})
