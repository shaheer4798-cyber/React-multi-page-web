import React from 'react'
import { FaPhoneAlt } from 'react-icons/fa'
import { GiAngryEyes } from 'react-icons/gi'
import { HiGlobeAlt } from 'react-icons/hi'
import { IoLogoFacebook, IoLogoInstagram, IoLogoTiktok, IoLogoYoutube } from 'react-icons/io5'
import { MdEmail } from 'react-icons/md'
import { NavLink } from 'react-router'

function Footer() {
  return (
    <div className='flex flex-col md:flex-row justify-between items-start border-t border-t-gray-500 py-10 md:py-15 px-5 md:px-10 gap-10 md:gap-8'>

      <div className='w-full md:w-[35%]'>
        <div className='flex items-center'>
          <GiAngryEyes size={65} color={"#8400ff"}/>
          <h1 className='text-xl md:text-2xl font-bold whitespace-nowrap'>
            React <span className='text-[#8400ff]'>Website</span>
          </h1>
        </div>

        <div>
          <p className='max-w-md font-light leading-6'>
            Building a better shopping experience with quality products, easy navigation, and a seamless online shopping journey. Shop smarter and enjoy more!
          </p>
          <p className='font-medium text-md my-3'>
            Shop smarter - enjoy more
          </p>
        </div>
      </div>

      <div className='w-full md:w-[65%] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.8fr_1.4fr_1.8fr] gap-8'>
        <div>
          <h1 className='font-bold w-fit border-b border-b-[#8400ff] pb-1 whitespace-nowrap'>
            Quick Links
          </h1>

          <ul className='font-medium flex flex-col gap-2 mt-4'>
            <li><NavLink to={'/'}>Home</NavLink></li>
            <li><NavLink to={'/products'}>Products</NavLink></li>
            <li><NavLink to={'/cart'}>Cart</NavLink></li>
            <li><NavLink to={'/about'}>About</NavLink></li>
          </ul>
        </div>

        <div>
          <h1 className='font-bold w-fit border-b border-b-[#8400ff] pb-1 whitespace-nowrap'>
            Contact On
          </h1>

          <div className='flex items-start gap-3 mt-5'>
            <div className='flex flex-col gap-3'>
              <FaPhoneAlt size={19} color='#8400ff' />
              <MdEmail size={22} color='#8400ff' />
              <HiGlobeAlt size={24} color='#8400ff' />
            </div>

            <ul className='font-medium flex flex-col gap-2'>
              <li>+92 300 23910021</li>
              <li>reactweb@support.co</li>
              <li>www.reactweb.com</li>
            </ul>
          </div>
        </div>

        <div>
          <h1 className='font-bold w-fit border-b border-b-[#8400ff] pb-1 whitespace-nowrap'>
            Follow Us
          </h1>

          <ul className='font-medium flex flex-wrap gap-4 mt-4'>
            <li><IoLogoTiktok size={25} color='#8400ff' /></li>
            <li><IoLogoYoutube size={25} color='#8400ff' /></li>
            <li><IoLogoFacebook size={25} color='#8400ff' /></li>
            <li><IoLogoInstagram size={25} color='#8400ff' /></li>
          </ul>

          <p className='font-light mt-5'>
            Stay connected with us for daily updates through our social media platforms.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Footer
