import React, { useContext, useEffect, useState } from 'react'
import { GiAngryEyes } from 'react-icons/gi'
import { NavLink } from 'react-router'
import { ProductContext } from '../context/ProductContext'

function Navbar() {

    const { Cart } = useContext(ProductContext)
    console.log("cart Items:", Cart)

  return (
    <div className='border-b border-b-gray-500 text-white flex flex-wrap items-center justify-between gap-y-2 px-4 py-3 md:px-7 Navbar'>
        <div className='flex items-center '>
            <GiAngryEyes size={50} color={"#8400ff"} className='md:w-[70px] md:h-[70px]'/>
            <h1 className='md:text-xl font-bold'>React <span className='text-[#8400ff]'>Website</span></h1>
        </div>

        <NavLink to={"/loginpage"} className='order-2 md:order-3 '><button className='bg-[#8400ff] font-semibold px-4 py-1 md:px-5 md:py-1.5 rounded-md'>Log in</button></NavLink>
        
        <ul className='flex items-center justify-center text-sm md:text-md text-md w-full md:w-auto md:gap-17 gap-12 order-3 md:order-2 md:order-none font-medium'>
            <li>
                <NavLink to={"/"}>Home</NavLink>
            </li>
            <li>
                <NavLink to={"/products"}>Products</NavLink>
            </li>
            <li className='flex items-center gap-2'>
                <NavLink to={"/cart"}>Cart</NavLink>
                <p className='border border-[#8400ff] rounded-2xl px-2'>{Cart.length}</p>
            </li>
        </ul>

    </div>
  )
}

export default Navbar