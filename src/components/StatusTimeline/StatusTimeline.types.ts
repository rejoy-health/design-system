export type TimelineState='done'|'now'|'later'|'problem'
export interface TimelineStep {id:string;label:string;detail?:string;state:TimelineState}
export interface StatusTimelineProps {steps:readonly TimelineStep[];label?:string}
export const stateLabel:Record<TimelineState,string>={done:'done',problem:'failed',now:'current',later:'not started'}
