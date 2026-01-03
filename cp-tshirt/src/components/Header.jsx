import { NavLink } from "react-router"
import {HiOutlineMenu, HiOutlineX} from 'react-icons/hi'
import {useState} from 'react'

const Header = () => {
  const [open, setOpen] = useState(false)

  return (
   <header className="bg-black text-white">
    <div className="container max-w-7xl mx-auto px-4 py-6 items-center flex justify-between">
        <div>
          <img src='/header.webp' alt="" />
        </div>
          <nav className="hidden md:flex gap-5 font-semibold items-center">
          <NavLink to='/'>Home</NavLink>
          <NavLink to='#about'>About</NavLink>
          <NavLink to='/produk'>Product</NavLink>
          <NavLink to=''>Testimoni</NavLink>
          <NavLink to=''>Blog</NavLink>
          <NavLink to='' className=" py-2 px-4 border rounded-lg ml-2">Contact</NavLink>
          </nav>
          <button onClick={() => setOpen(!open)} className="md:hidden text-3xl">{open ? <HiOutlineX /> : <HiOutlineMenu/>}</button>
    </div>
    <div className={`md:hidden bg-black transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden`}>
          <nav className="flex flex-col gap-4 px-6 py-6 font-semibold">
            <NavLink to='' onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to='' onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to='' onClick={() => setOpen(false)}>Product</NavLink>
            <NavLink to='' onClick={() => setOpen(false)}>Testimoni</NavLink>
            <NavLink to='' onClick={() => setOpen(false)}>Blog</NavLink>
            <NavLink to='' onClick={() => setOpen(false)} className='py-2 px-4 border rounded-lg w-fit'>Contact</NavLink>
          </nav>
        </div>
   </header>
  )
}

export default Header
