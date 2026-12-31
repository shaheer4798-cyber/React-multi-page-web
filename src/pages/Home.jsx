import React from 'react'
import { NavLink } from 'react-router'
import HeroImage from '../assets/hero.png'
import Products from './Products'

function Home() {
  console.log("HeroImage is here", HeroImage)

  return (

    <div>
        <div className='flex flex-col-reverse text-center md:text-left md:flex-row items-center px-7 pb-10 md:p-8 md:py-14 homeSection'>
          <div>
            <p className='font-medium text-base md:text-lg mb-2 text-[#8400ff]'> Shop smarter - enjoy more</p>
            <h1 className='text-3xl flex flex-col xl:flex-none md:text-4xl font-bold md:leading-11'><span>Welcome to my</span> <span>React <span className='text-[#8400ff]'>E-Commerce Website.</span></span></h1>
            <p className='hidden md:block mt-5 md:pe-25 font-light text-lg homePara'>Discover a smarter way to shop! Explore a wide range of products, find what you need, and enjoy a smooth and convenient online shopping experience.</p>
            <h3 className='font-medium md:mt-7 mt-3 px-5 md:px-0 md:text-lg'>Your next favorite product is just a click away!</h3>
            <NavLink to={"/products"}><button className='bg-[#8400ff] font-semibold mt-5 md:mt-10 px-5 py-2 rounded-md'>Explore Products</button></NavLink>
          </div>

          <div className='w-full'>
            <img src={HeroImage} alt="Hero-Image" className='w-full mx-auto' />
          </div>
        </div>

        <div className='my-20'>
            <Products />
        </div>

    </div>


  )
}

export default Home