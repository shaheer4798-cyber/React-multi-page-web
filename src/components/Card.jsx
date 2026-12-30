import React, { useContext } from 'react'
import { FaOpencart } from 'react-icons/fa'
import { TfiMoreAlt } from 'react-icons/tfi'
import { useNavigate } from 'react-router'
import { ProductContext } from '../context/ProductContext';

function Card(props) {

  const navigate = useNavigate()
  const product = props.product

  const { Cart, setCart } = useContext(ProductContext)
  
  const addToCart = (prod) => {
    setCart(prod)
    alert("Product added to cart")
  }

  return (

      <div className='p-2 rounded-xl shadow-xl w-full md:w-[23%] border border-gray-600'>
          <img src={product.images[0].url} alt="Card-Image" className='rounded-xl' />

        <div className='pt-2 flex flex-col justify-between gap-2'>
            <h2 className='font-bold truncate'>{product.productName}</h2>
            <p className='font-light'>{product.description}</p>
            <h3 className='font-semibold'>${product.price}</h3>
  
          <div className='flex flex-col gap-2'>
            <button className='flex items-center justify-center 
            border border-[#8400ff] w-full text-white py-1 gap-3  rounded-lg ' onClick={() => navigate(`/productDetails/${product.id}`)}>{<TfiMoreAlt size={23} />} <span>View Details</span></button>
            <button className='flex justify-center 
            bg-[#8400ff] w-full text-white py-2 gap-3  rounded-lg ' onClick={() => {addToCart(product)}}>{<FaOpencart size={26} />} <span>Add to Cart</span></button>
          </div>
        </div>
      </div>
  )
}

export default Card