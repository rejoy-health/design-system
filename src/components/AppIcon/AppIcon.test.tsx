import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { AppIcon } from './AppIcon'
import { BRAND_MARK_PATHS } from '../Wordmark/BrandMarkPaths'
import { colorTokens } from '../../tokens'
describe('AppIcon', () => {
  it('reuses the canonical mark and provides an accessible image name', () => {
    render(<DesignSystemProvider><AppIcon label="Re:Joy app" bgColor="coral"/></DesignSystemProvider>)
    const image = screen.getByRole('img', { name: 'Re:Joy app' })
    const paths = image.querySelectorAll('path')
    expect(paths[0]?.getAttribute('d')).toBe(BRAND_MARK_PATHS.outer)
    expect(paths[2]?.getAttribute('fill')).toBe(colorTokens.white)
  })
  it('keeps one accessible named image when rendered bare', () => {
    render(<DesignSystemProvider><AppIcon bare variant="mono" size={24}/></DesignSystemProvider>)
    const svg=screen.getByRole('img', { name: 'Re:Joy' }).querySelector('svg')
    expect(svg?.querySelectorAll('path')).toHaveLength(1)
    expect(svg?.querySelector('circle')?.getAttribute('r')).toBe('14')
  })
  it('keeps full canonical artwork when requested at a small size', () => {
    render(<DesignSystemProvider><AppIcon bare size={24} markDetail="full"/></DesignSystemProvider>)
    expect(screen.getByRole('img', {name:'Re:Joy'}).querySelectorAll('path')).toHaveLength(3)
  })
})
