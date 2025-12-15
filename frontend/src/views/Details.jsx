import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  
  useEffect(() => {
    axios
      .get(`http://localhost:3000/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1; 
    } else {
      cart.push({ ...product, quantity: 1 });  
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} added to cart!`);
  };

  if (!product) return <h2 className="loading">Loading Product...</h2>;

  return (
    <div className="details-page">

      <h1 className="page-title">{product.name} - Full Details</h1>
      <p className="page-subtitle">
        Delicious food prepared with love, fresh ingredients, and an unforgettable taste.
      </p>

      <div className="details-card">

        <img src={product.image} alt={product.name} className="details-image" />

        <div className="details-info">
          <h2 className="product-title">{product.name}</h2>

          <p className="product-description">{product.description}</p>

          <div className="food-details-paragraph">
            <p>
              This dish is crafted using premium-quality ingredients to ensure a rich flavor 
              and delightful aroma. Whether you enjoy it as a meal or snack, this food brings 
              comfort, taste, and freshness in every bite.
            </p>
          </div>

          <div className="info-box">
            <p className="info-item">
              <strong>Price:</strong> ${product.price}
            </p>
            <p className="info-item">
              <strong>Available Quantity:</strong> {product.quantity}
            </p>
          </div>

          <div className="nutrition-section">
            <h3>Nutrition Highlights</h3>
            <ul>
              <li>✔ Rich in protein</li>
              <li>✔ Fresh organic ingredients</li>
              <li>✔ Zero preservatives</li>
              <li>✔ Balanced flavors</li>
              <li>✔ Hygienically cooked</li>
            </ul>
          </div>

          <div className="gallery-section">
            <h3>More Images</h3>
            <div className="thumbnail-grid">
              <img src={product.image} alt="" className="thumb" />
              <img src={product.image} alt="" className="thumb" />
              <img src={product.image} alt="" className="thumb" />
            </div>
          </div>

          {/* ADD TO CART BUTTON */}
          <button className="add-btn" onClick={() => addToCart(product)}>
            Add to Cart 🛒
          </button>

        </div>

      </div>
    </div>
  );
}

export default Details;
