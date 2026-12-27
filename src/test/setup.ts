import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom does not implement the Web Animations API used by @tamagui/spinner
if (typeof Element !== 'undefined' && !Element.prototype.animate) {
  Element.prototype.animate = (() => ({
    cancel: () => {},
    finish: () => {},
    pause: () => {},
    play: () => {},
  })) as unknown as typeof Element.prototype.animate
}

afterEach(() => {
  cleanup()
})
