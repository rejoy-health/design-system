import { render } from '@testing-library/react'
import { describe,it,expect } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { AudioWaveform } from './AudioWaveform'
describe('AudioWaveform',()=>{it('handles neutral state',()=>{const {container}=render(<DesignSystemProvider><AudioWaveform playing={false} bars={6}/></DesignSystemProvider>);expect(container.querySelector('[aria-hidden=true]')).toBeTruthy()})})
