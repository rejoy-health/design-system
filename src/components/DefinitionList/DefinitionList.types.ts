import type { ReactNode } from 'react'
export interface FactItem { id:string; label:string; value:ReactNode }
export interface DefinitionListProps { items:readonly FactItem[] }
