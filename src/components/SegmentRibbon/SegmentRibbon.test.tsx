import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { SegmentRibbon,SegmentLegend } from './SegmentRibbon'
describe('SegmentRibbon',()=>{it('handles neutral state',()=>{render(<DesignSystemProvider><SegmentRibbon parts={['juniper',null,'coral']} ariaLabel='Three segments'/><SegmentLegend items={[{label:'A',color:'juniper'}]}/></DesignSystemProvider>);expect(screen.getByRole('img',{name:'Three segments'})).toBeTruthy();expect(screen.getByText('A')).toBeTruthy()})})
