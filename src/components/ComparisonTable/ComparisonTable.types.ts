import type {ReactNode} from 'react'
export interface ComparisonRow {id:string;label:string;prior:ReactNode;proposed:ReactNode}
export interface ComparisonTableProps {rows:readonly ComparisonRow[];priorLabel?:string;nextLabel?:string;detailLabel?:string;label?:string}
