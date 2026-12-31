import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { ComparisonTable } from './ComparisonTable'
describe('ComparisonTable',()=>{it('handles neutral state',()=>{render(<DesignSystemProvider><ComparisonTable rows={[{id:"a",label:"Setting",prior:"Old",proposed:"New"}]}/></DesignSystemProvider>);expect(screen.getByRole("table",{name:"Comparison"})).toBeTruthy();expect(screen.getByRole("rowheader",{name:"Setting"})).toBeTruthy();expect(screen.getByRole("columnheader",{name:"Now"})).toBeTruthy()})})
