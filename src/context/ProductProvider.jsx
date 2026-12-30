import React, { useEffect, useState } from 'react'
import { ProductContext } from './ProductContext'

function ProductProvider({ children }) {

  const [Cart, setCart] = useState([])
  const cart = JSON.parse(localStorage.getItem('Cart'))
  
  useEffect(() => {
    setCart(cart)
  }, [])

  const setCartState = (prod) => {
      setCart((prev) => [...prev, prod])
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((product) => product.id !== id))
    alert("Product Removed from your cart.")
  }

  useEffect(() => {
      localStorage.setItem('Cart', JSON.stringify(Cart))
  }, [Cart])

  return (
    <ProductContext.Provider value={{ Cart, setCart: setCartState, removeFromCart }}>{children}</ProductContext.Provider>
  )
}

export default ProductProvider