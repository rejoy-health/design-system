import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { StatusTimeline } from './StatusTimeline'
describe('StatusTimeline',()=>{it('handles neutral state',()=>{render(<DesignSystemProvider><StatusTimeline steps={[{id:"1",label:"First",state:"done"},{id:"2",label:"Second",state:"now"}]}/></DesignSystemProvider>);expect(screen.getByRole("list",{name:"Progress"})).toBeTruthy();expect(screen.getAllByRole("listitem")[1]?.getAttribute("aria-current")).toBe("step");expect(screen.getByText(", done")).toBeTruthy()})})
