
import React, { useContext, useEffect, useState } from 'react'
import { FaOpencart } from 'react-icons/fa';
import Card from './Card';
import { useNavigate, useParams } from 'react-router';
import PageNotFound from '../pages/PageNotFound';
import { ProductContext } from '../context/ProductContext';

function ProductDetails(prod) {

  const { Cart, setCart } = useContext(ProductContext)

  const params = useParams() 
  const navigate = useNavigate()
  const productId = params.productId
  const [products, setProducts] = useState([])
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const addToCart = (prod) => {
    setCart(prod)
    alert("Product added to cart")
  }

  
  useEffect(() => {
      fetch("https://fake.jsonmockapi.com/products?length=12", {
        "method": "GET",
        "headers": {
          "Content-Type": "application/json"
        }
      })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => {
          console.log(data)
          setProducts(data)
          setLoading(false)  
      })
      .catch(error => console.error(error));
  }, [])

  useEffect(() => {
    const filteredProduct = products.find((item) => item.id == productId)
    console.log("filteredProduct", filteredProduct)
    setProduct(filteredProduct)
  }, [products, productId])

  const randomProducts = [...products].filter((item) => item.id != productId)
  .sort(() => Math.random() - 0.5).slice(0, 4)

    
  if (loading) {
    return <p className='font-light text-xl text-center my-60 mb-70'>Loading please wait ....</p>
  }
  if (!product) {
    return <PageNotFound />
  }

  if (product) {
    return (
      <div className='flex flex-col gap-8 md:gap-5 border border-gray-500 rounded-2xl my-5 md:my-10 mx-5 md:mx-20 mb-20 p-3 md:p-5'>
        <div className='border border-gray-500 rounded-2xl p-2 md:p-0 md:border-none flex flex-col md:flex-row gap-2 md:items-top md:gap-6 '>
          <img src={product.images[0].url} alt="Product-Image" className='rounded-2xl w-100'/>
          <div className='w-full flex flex-col gap-2 justify-between'>
            <div>
              <div className='flex justify-between'>
                <h1 className='font-bold text-2xl'>{product.productName}</h1>
                <h3 className='font-bold'>{product.rating}⭐</h3>
              </div>
              <h3 className='font-bold text-gray-300 text-lg'>{product.category}</h3>
            </div>
            <p className='font-light'>{product.description}</p>
            <h3 className='font-semibold text-gray-300 text-lg'>Stock ({product.stock})</h3>
            <h3 className='font-semibold text-lg'>${product.price}</h3>
            <button onClick={() => addToCart(product)} className='flex justify-center 
                bg-[#8400ff] w-full text-white py-2 gap-3 rounded-md'>{<FaOpencart size={26} />} <span>Add to Cart</span></button>
          </div>
        </div>
    
        <div className=''>
          <h1 className='font-bold text-xl'>Other Products</h1>
    
          <div className='flex flex-col gap-3 md:flex-row md:flex-wrap justify-between mt-4'>
              {
                products.length > 0 ? randomProducts.map((product) => {
                  return (
                  <div onClick={() => navigate(`/productDetails/${product.id}`)} className='md:w-68 w-full border border-gray-500 rounded-2xl p-2 md:p-3' key={product.id}>
                    <img src={product.images[0].url} alt="product-Image" className='rounded-lg w-full object-cover' />
                    <div className='flex flex-col gap-1'>
                      <h1 className='font-bold text-lg mt-2 truncate'>{product.productName}</h1>
                      <p className='font-light truncate'>{product.description}</p>
                      <h1 className='font-bold'>${product.price}</h1>
                    </div>
                  </div> )
                }) : "Loading..."               
              }
          </div>
        </div>
            
      </div>
  )}  
}

export default ProductDetails