import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Sparkline } from './Sparkline'
describe('Sparkline',()=>{it('handles neutral state',()=>{const {container}=render(<DesignSystemProvider><Sparkline points={[1,3,2]} max={4} ariaLabel='Example chart'/></DesignSystemProvider>);expect(screen.getByRole('img',{name:'Example chart'})).toBeTruthy();expect(container.querySelectorAll('circle')).toHaveLength(3)})})
