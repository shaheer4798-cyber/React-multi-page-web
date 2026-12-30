import React, { useEffect, useState } from 'react'
import Card from '../components/Card';
import ProductDetails from '../components/ProductDetails';

function Products() {

    const [products, setProducts] = useState([])
    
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
        })
        .catch(error => console.error(error));
    }, [])


  return (
    <div className='m-4 md:m-8'>
        <h1 className='text-2xl text-white font-bold my-5'>Products</h1>

        <div className='flex flex-col md:flex-row md:flex-wrap md:gap-7 gap-4 mt-2'>
            {
                products.length > 0 ? products.map((product) => {
                    return <Card product={product} />
                }) : "Loading..."
            }
        </div>
    </div>
  )
}

export default Products