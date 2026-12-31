import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { DefinitionList } from './DefinitionList'
describe('DefinitionList',()=>{it('handles neutral state',()=>{render(<DesignSystemProvider><DefinitionList items={[{id:"a",label:"Label",value:"Value"}]}/></DesignSystemProvider>);expect(screen.getByText("Label").tagName).toBe("DT");expect(screen.getByText("Value").tagName).toBe("DD")})})
