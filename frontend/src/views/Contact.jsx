import React from "react";
import "./Contact.css";

function Contact() {
  const cafes = [
    {
      name: "Café Delizia",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      location: "12, Coffee Street, Bengaluru, India",
      about: "A cozy Italian-themed café famous for its espresso and cheesecakes.",
      variety: "Espresso, Cheesecake, Pasta, Tiramisu",
    },
    {
      name: "The Bean House",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
      location: "23, Brew Lane, Mumbai, India",
      about: "Rustic coffee shop serving hand-brewed drinks and vegan snacks.",
      variety: "Cold Brew, Vegan Sandwiches, Matcha Latte",
    },
    {
      name: "Mocha Magic",
      image: "https://images.unsplash.com/photo-1498804103079-a6351b050096",
      location: "8, Cocoa Road, Delhi, India",
      about: "Warm ambience with delicious mocha blends and pancakes.",
      variety: "Mocha, Pancakes, Hot Chocolate, Brownies",
    },
    {
      name: "Brew & Bite",
      image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df",
      location: "45, Aroma Street, Pune, India",
      about: "Known for creative latte art and fresh sandwiches.",
      variety: "Latte, Club Sandwich, Smoothies, Waffles",
    },
    {
      name: "Cafe Aroma",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
      location: "67, Coffee Corner, Jaipur, India",
      about: "Famous for cappuccinos and delightful bakery treats.",
      variety: "Cappuccino, Garlic Bread, Chocolate Muffins",
    },
    {
      name: "The Roasted Bean",
      image: "https://s3-media0.fl.yelpcdn.com/bphoto/HFCvgO1qlAOwXzhcDC4UcA/348s.jpg",
      location: "10, Roast Avenue, Chennai, India",
      about: "Modern café offering croissants and caramel macchiatos.",
      variety: "Macchiato, Croissant, Bagel, Espresso Shots",
    },
    {
      name: "Choco Brew Café",
      image: "https://tse1.mm.bing.net/th/id/OIP.XviQn7oZH0wMXSUM3XA8MwHaE7?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      location: "99, Bliss Road, Ahmedabad, India",
      about: "A heaven for chocolate lovers with creative desserts.",
      variety: "Hot Chocolate, Brownies, Chocolate Frappe",
    },
    {
      name: "Java Junction",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187",
      location: "54, Energy Street, Hyderabad, India",
      about: "Trendy place for quick coffee and hangouts.",
      variety: "Espresso, Donuts, Iced Coffee, Bagels",
    },
    {
      name: "Bistro Bliss",
      image: "https://dt4l9bx31tioh.cloudfront.net/eazymedia/restaurant/691418/restaurant020231027103415.jpeg?width=818&height=450&mode=crop?format=auto&quality=80",
      location: "78, Bliss Garden, Kolkata, India",
      about: "Brunch lovers’ paradise with shakes and waffles.",
      variety: "Waffles, Smoothies, Shakes, Omelettes",
    },
    {
      name: "Café Morning Star",
      image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
      location: "2, Sunrise Avenue, Goa, India",
      about: "Beautiful seaside café known for fresh breakfast and view.",
      variety: "Coffee, Croissant, Avocado Toast, Fruit Bowls",
    },
  ];

  return (
    <section className="contact-section">
     
      <div className="floating-bubble bubble1"></div>
      <div className="floating-bubble bubble2"></div>
      <div className="floating-bubble bubble3"></div>

      <div className="contact-container">
        <h1 className="contact-title">☕ Explore Our Cafés</h1>
        <p className="contact-description">
          Discover our 10 delightful cafés across India — each serving love,
          aroma, and a unique taste in every cup.
        </p>

        <div className="cafe-grid">
          {cafes.map((cafe, index) => (
            <div className="cafe-card" key={index}>
              <img src={cafe.image} alt={cafe.name} className="cafe-image" />
              <div className="cafe-info">
                <h2>{cafe.name}</h2>
                <p><strong>📍 Location:</strong> {cafe.location}</p>
                <p><strong>💬 About:</strong> {cafe.about}</p>
                <p><strong>🍰 Variety:</strong> {cafe.variety}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
