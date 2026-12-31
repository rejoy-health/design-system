export interface ActionMenuItem { id:string; label:string; onSelect:()=>void; disabled?:boolean }
export interface ActionMenuProps { items:readonly ActionMenuItem[]; label?:string; status?:string; disabled?:boolean; initials?:string }
