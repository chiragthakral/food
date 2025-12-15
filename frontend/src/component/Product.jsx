import React,{useState, useEffect}from 'react';
import './Product.css';
 import { Link } from 'react-router-dom'
import axios from 'axios'



function Product() {
  const [products,setproducts]=useState([]);
    useEffect(()=>{
      axios.get(`http://localhost:3000/`)
      .then((res)=>setproducts(res.data.products))
      .catch((err)=>console.log(err));
    })

    if(!products) return;

    const addToCart=(item)=>{
      // console.log(item);

      axios.post('http://localhost:3000/cart',item)
      .then((res)=>alert("item added successfully"))
      .catch((err)=>console.log(err))
    }

    
  return (
    <div className="product-page">
      <h1>🍽️ Our Special Food Items</h1>
      <p className="subtitle">
        Delicious, fresh, and made with love — explore our chef’s top creations!
      </p>

      <div className="product-grid">
        {products.map((item,index) => (
          <div className="product-card" key={item.id}>
             <Link to={`/details/${item.id}`}>
            <img src={item.image} alt={item.name} />
           </Link>
            <div className="product-info">
              <h2>{item.name}</h2>
              <p className="desc">{item.description}</p>
              {/* <p><strong>Quantity:</strong> {item.quantity}</p> */}
              <p className="price">💲{item.price.toFixed(2)}</p>
              <button className="add-btn" onClick={()=>addToCart(item)}>Add to Cart 🛒</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
