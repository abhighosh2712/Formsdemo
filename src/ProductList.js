import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function ProductList() {
    useEffect(()=>{

        axios.get('https://dummyjson.com/products').then(product=>{

          console.log("products",product)
        })
    })
  return (
    <div>Hello</div>
    
  )
}

export default ProductList