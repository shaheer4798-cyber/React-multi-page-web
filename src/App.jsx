import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import Products from './pages/Products'
import Home from './pages/Home'
import Cart from './pages/Cart'
import PageNotFound from './pages/PageNotFound'
import ProductDetails from './components/ProductDetails'
import ProductProvider from './context/ProductProvider'
import Footer from './components/Footer'

function App() {
  return (
    <div className='text-white'>

      <ProductProvider>

        <Navbar />
        <Routes>
          <Route path="*" element={<PageNotFound />} />
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/productDetails/:productId' element={<ProductDetails />} />
        </Routes>

      </ProductProvider>

      <Footer />

    </div>
  )
}

export default App