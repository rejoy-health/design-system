import { render,screen,fireEvent } from '@testing-library/react'
import { describe,it,expect,vi } from 'vitest'
import { DesignSystemProvider } from '../../config'
import { VoiceMessageBubble } from './VoiceMessageBubble'
describe('VoiceMessageBubble',()=>{it('handles neutral state',()=>{const cb=vi.fn();const {rerender}=render(<DesignSystemProvider><VoiceMessageBubble playing={false} duration="0:15" onTogglePlay={cb}/></DesignSystemProvider>);expect(screen.getByText("0:15")).toBeTruthy();fireEvent.click(screen.getByRole("button",{name:"Play voice message"}));expect(cb).toHaveBeenCalledTimes(1);rerender(<DesignSystemProvider><VoiceMessageBubble playing={true} duration="0:15"/></DesignSystemProvider>);const button=screen.getByRole("button",{name:"Pause voice message"});expect(button.getAttribute("aria-pressed")).toBe("true");expect(button.getAttribute("aria-disabled")).toBe("true");fireEvent.click(button);expect(cb).toHaveBeenCalledTimes(1)})})
