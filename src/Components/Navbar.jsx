import React from 'react'
import {Link, NavLink} from "react-router"
import { logo } from "../assets/admin_assets/assets"
import {assets} from "../assets/frontend_assets/assets"
function Navbar() {
  return (
    <header className='mt-4 mb-8 flex justify-between items-center'>
      <Link to='/'>
        <img src={logo} alt='logo' fetchPriority='high' className='w-30 h-16'/>
        </Link>
      <nav className='hidden md:flex'>
        <ul className=' inline-flex gap-10 font-semibold '>
        <NavLink to='/'>Home</NavLink>
        <NavLink className='border-b-4 border-black pb-2' to='/collection'>Collection</NavLink>
        <NavLink to='/about'>About</NavLink>
        <NavLink to='/Contact'>Contact</NavLink>
      </ul>
      </nav>
      <div className='flex gap-4 items-center'>
        <img className='w-6 h-6' src={assets.search_icon}/>
        <img className='w-6 h-6' src={assets.profile_icon}/>
        <img className='w-6 h-6' src={assets.cart_icon}/>
        <img className='w-6 h-6' src={assets.menu_icon}/>
      </div>
    </header>
  )
}

export default Navbar
