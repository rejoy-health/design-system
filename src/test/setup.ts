import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

// jsdom does not implement the Web Animations API used by @tamagui/spinner
if (typeof Element !== 'undefined' && !Element.prototype.animate) {
  Element.prototype.animate = (() => ({
    cancel: () => {},
    finish: () => {},
    pause: () => {},
    play: () => {},
  })) as unknown as typeof Element.prototype.animate
}

let consoleMessages: string[] = []
let warnSpy: ReturnType<typeof vi.spyOn>
let errorSpy: ReturnType<typeof vi.spyOn>

const IGNORED_JSDOM_ERRORS = ['Could not parse CSS stylesheet']

beforeEach(() => {
  consoleMessages = []
  warnSpy = vi.spyOn(console, 'warn').mockImplementation((...args: unknown[]) => {
    consoleMessages.push(`console.warn: ${args.map(String).join(' ')}`)
  })
  errorSpy = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    const message = args.map(String).join(' ')
    if (IGNORED_JSDOM_ERRORS.some((ignored) => message.includes(ignored))) {
      return
    }
    consoleMessages.push(`console.error: ${message}`)
  })
})

afterEach(() => {
  cleanup()
  warnSpy.mockRestore()
  errorSpy.mockRestore()
  if (consoleMessages.length > 0) {
    throw new Error(`Unexpected console output during test:\n${consoleMessages.join('\n')}`)
  }
})
