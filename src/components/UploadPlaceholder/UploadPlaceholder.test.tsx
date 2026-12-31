import { render,screen,fireEvent } from '@testing-library/react'
import { describe,it,expect,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { UploadPlaceholder } from './UploadPlaceholder'
describe('UploadPlaceholder',()=>{it('handles neutral state',()=>{const up=vi.fn();render(<DesignSystemProvider><UploadPlaceholder filename='example.txt' onUpload={up}/></DesignSystemProvider>);expect(screen.getByText('example.txt')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'Replace'}));expect(up).toHaveBeenCalledTimes(1)})})
