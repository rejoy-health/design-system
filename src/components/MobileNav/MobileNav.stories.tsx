import { useState } from 'react'
import type { Meta,StoryObj } from '@storybook/react'
import { MobileNav } from './MobileNav'
const meta:Meta<typeof MobileNav>={title:'Components/MobileNav',component:MobileNav};export default meta
type Story=StoryObj<typeof MobileNav>
function Demo(){const [active,setActive]=useState('home');return <MobileNav items={[{id:'home',label:'Home',icon:'home'},{id:'list',label:'List',icon:'layers'},{id:'calendar',label:'Calendar',icon:'calendar'},{id:'group',label:'Group',icon:'users'}]} active={active} onNavigate={setActive}/>}
export const Default:Story={render:()=> <Demo/>}
