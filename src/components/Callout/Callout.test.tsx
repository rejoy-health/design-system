import { render,screen } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { Callout } from './Callout'
describe('Callout',()=>{it('handles neutral state',()=>{render(<DesignSystemProvider><Callout tone="urgent" announce icon="alert-circle">Example notice</Callout></DesignSystemProvider>);expect(screen.getByRole("alert")).toBeTruthy();expect(screen.getByText("Example notice")).toBeTruthy()})})
