import { render,screen,fireEvent } from '@testing-library/react'
import { describe,it,expect,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Toast } from './Toast'
describe('Toast',()=>{it('handles neutral state',()=>{const dismiss=vi.fn();const {rerender}=render(<DesignSystemProvider><Toast message='Saved' durationMs={null} onDismiss={dismiss}/></DesignSystemProvider>);expect(screen.getByRole('status').textContent).toContain('Saved');fireEvent.click(screen.getByRole('button',{name:'Dismiss notification'}));expect(dismiss).toHaveBeenCalledTimes(1);rerender(<DesignSystemProvider><Toast message={null} onDismiss={dismiss}/></DesignSystemProvider>);expect(screen.queryByRole('status')).toBeNull()})})
