import React from "react";
import { useState,useEffect } from "react";
import Child from "./Components/child";
const App = () => {
  const [products,setProducts] = useState([])
   const product = [
  {
    id: 1,
    title: "iPhone 16 Pro",
    price: 129999,
    description: "Apple iPhone 16 Pro with A18 Pro chip and 256GB storage.",
    category: "Mobiles",
    image: "https://via.placeholder.com/150",
    rating: {
      rate: 4.8,
      count: 520
    }
  },
  {
    id: 2,
    title: "Samsung Galaxy S25",
    price: 89999,
    description: "Samsung flagship smartphone with AMOLED display.",
    category: "Mobiles",
    image: "https://via.placeholder.com/150",
    rating: {
      rate: 4.6,
      count: 410
    }
  },
  {
    id: 3,
    title: "HP Victus Laptop",
    price: 75999,
    description: "15.6-inch gaming laptop with Intel Core i5 and RTX 3050.",
    category: "Laptops",
    image: "https://via.placeholder.com/150",
    rating: {
      rate: 4.5,
      count: 290
    }
  },
  {
    id: 4,
    title: "Boat Rockerz 550",
    price: 2499,
    description: "Wireless Bluetooth over-ear headphones.",
    category: "Accessories",
    image: "https://via.placeholder.com/150",
    rating: {
      rate: 4.3,
      count: 180
    }
  },
  {
    id: 5,
    title: "Logitech Wireless Mouse",
    price: 899,
    description: "Ergonomic wireless mouse with USB receiver.",
    category: "Accessories",
    image: "https://via.placeholder.com/150",
    rating: {
      rate: 4.4,
      count: 640
    }
  }
];
  useEffect(()=>{
   fetch("https://fakestoreapi.com/products")
   .then((Response)=>Response.json())
   .then((data)=>setProducts(data))
  },[])
  return(
    <div>
       {
        products.map((product)=>(
          <div key={product.id}>
              {product.title}
              {product.price}
              {product.description}
              {product.category}
              <img src={product.image} alt="" />
              {product.rating.rate}
              {product.rating.count}
          </div>
        ))
       }
       <Child />
    </div>
  )
}
export default App;