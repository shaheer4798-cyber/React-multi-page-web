import React, { useContext } from 'react'
import { RiDeleteBin5Fill } from 'react-icons/ri'
import { ProductContext } from '../context/ProductContext'

function Cart() {

  const { Cart, removeFromCart } = useContext(ProductContext)

  if (!Cart || Cart.length <= 0 ) {
    
    return <div className='my-5 mb-10 mx-7'>
              <h1 className='text-2xl font-bold'>Your Cart</h1>
              <div className='flex flex-wrap border border-gray-500 mt-2 rounded-xl p-3'>
                <p className=''>Your Cart Is Empty!</p>
              </div>
          </div>
  }

  return (
    <div className='m-8 mb-10'>
        <h1 className='text-2xl font-bold'>Your Cart</h1>

        <div className='flex flex-col md:flex-row md:flex-wrap gap-4 md:gap-7 border border-gray-500 mt-2 rounded-xl p-3'>
          {
            Cart.length > 0 ? Cart.map((product) => {
              return (
                <div className='w-full md:w-[23%] flex flex-col justify-between gap-2 border border-gray-500 p-2 rounded-xl'>
                  <img src={product.images[0].url} alt="Product-image" className='rounded-xl' />
                  <div className='flex flex-col'>
                    <div className='flex justify-between items-center'>
                      <h1 className='font-bold text-md md:text-lg'>{product.productName}</h1>
                      <h3 className='text-gray-300 font-semibold'>{product.rating}⭐</h3>
                    </div>
                    <h3 className='text-gray-300 font-semibold'>{product.category}</h3>
                  </div>
                  <p className='font-light'>{product.description}</p>
                  <div className='flex justify-between items-center'>
                    <h3 className='text-lg font-semibold'>${product.price}</h3>
                  </div>
                  <button onClick={() => {removeFromCart(product.id)}} className='flex justify-center bg-[#8400ff] items-center w-full text-white py-2 gap-2 rounded-lg '>{<RiDeleteBin5Fill size={21} />}<span className='font-semibold '>remove</span></button>
                </div>
              )}) : "Loading..."
          }
        </div>
    </div>
  )
}

export default Cart