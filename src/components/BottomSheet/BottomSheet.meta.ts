import type { ComponentMeta } from '../../meta/types'
export const bottomSheetMeta: ComponentMeta = {
 name:'BottomSheet',category:'feedback',platforms:['web','native'],
 description:'Controlled standalone bottom sheet with fit/tall modes, optional title, drag and content padding.',
 storyId:'components-bottomsheet--default',magicPatternsRef:'shared/rejoy-design-system/components/BottomSheet',
 whenToUse:['A bottom-anchored overlay independently of device.'],
 whenNotToUse:['Centered dialog that adapts to touch (use Modal).'],
 a11y:['Tamagui modal Sheet provides accessible name, web Escape and focus support.','Close button for titled or nondraggable bare sheets.','Native runtime and drag gestures require device verification.']
}
