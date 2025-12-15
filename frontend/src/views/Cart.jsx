import React, { useEffect, useState } from 'react';
import './Cart.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/cart')
      .then((res) => setCartItems(res.data))
      .catch((err) => console.log(err))
  }, []);

  // -------- UPDATE QTY ---------
  const updateQty = (id, newQty) => {
    if (newQty < 1) return; // prevent zero qty

    // Update on frontend instantly
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQty } : item
    );
    setCartItems(updated);

    // Update on backend
    axios.put(`http://localhost:3000/cart/update/${id}`, {
      quantity: newQty
    })
      .then(() => console.log("Quantity updated"))
      .catch((err) => console.log(err));
  };

  const deleteHandle = (id) => {
    axios.delete(`http://localhost:3000/cart/delete/${id}`)
      .then(() => {
        setCartItems(cartItems.filter((item) => item.id !== id));
      })
      .catch((err) => console.log(err));
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item, index) => (
                <tr key={index}>
                  <td>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-img"
                      height={100}
                      width={100}
                    />
                  </td>

                  <td>{item.name}</td>

                  {/* Quantity Input */}
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        updateQty(item.id, Number(e.target.value))
                      }
                    />
                  </td>

                  <td>${item.price}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>

                  <td>
                    <button onClick={() => deleteHandle(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <h3>Total: ${totalAmount.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;