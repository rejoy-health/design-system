import { Text,View,XStack,styled,isWeb } from 'tamagui'
export interface UploadPlaceholderProps { filename?:string; label?:string; onUpload?:()=>void; disabled?:boolean }
const Choose=styled(View,{name:'UploadChoose',render:'button',alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'mistSage',backgroundColor:'background hover:backgroundHover',borderRadius:'$sm',paddingHorizontal:'$3',paddingVertical:6,cursor:'pointer',flexShrink:0,outlineWidth:'focus-visible:2px',outlineStyle:'focus-visible:solid',outlineColor:'focus-visible:borderColor'})
export function UploadPlaceholder({filename,label='Upload document',onUpload,disabled=false}:UploadPlaceholderProps){
 const unavailable=disabled||!onUpload
 return <XStack alignItems="center" justifyContent="space-between" gap="$4" borderRadius="$md" borderWidth={1} borderStyle="dashed" borderColor="mistSage" backgroundColor="backgroundApp" paddingHorizontal="$4" paddingVertical="$3">
  <Text minWidth={0} flex={1} numberOfLines={1} color={filename?'color':'colorMuted'} fontFamily="$body" fontSize="$md">{filename||'No document uploaded yet'}</Text>
  <Choose role="button" aria-disabled={unavailable||undefined} opacity={unavailable?0.6:1} {...(isWeb?{type:'button',disabled:unavailable} as Record<string,unknown>:{accessibilityRole:'button' as const,accessibilityState:{disabled:unavailable}})} onPress={()=>{if(!unavailable)onUpload?.()}}>
    <Text fontFamily="$body" fontSize="$xs" fontWeight="500" color="juniper">{filename?'Replace':label}</Text>
  </Choose>
 </XStack>
}
