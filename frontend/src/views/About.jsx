import React from "react";
import "./About.css";

function About() {
  const foods = [
    {
      name: "Margherita Pizza",
      image:
        "https://simplyhomecooked.com/wp-content/uploads/2023/04/Margherita-Pizza-3.jpg",
      description:
        "Classic Italian pizza topped with mozzarella cheese, tomato sauce, and fresh basil leaves.",
      functions: [
        "Provides energy through carbohydrates.",
        "Boosts mood with cheesy flavors.",
        "Can be shared for social meals."
      ],
      advantages: [
        "Rich in calcium and protein.",
        "Customizable with toppings.",
        "Quick and satisfying meal."
      ],
      disadvantages: [
        "High in calories and fat.",
        "May contain processed ingredients.",
        "Too much cheese can cause bloating."
      ],
      components: ["Dough", "Tomato Sauce", "Mozzarella", "Basil", "Olive Oil"]
    },
    {
      name: "Veggie Burger",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
      description:
        "A healthy burger packed with fresh veggies, lettuce, tomato, and a plant-based patty.",
      functions: [
        "Provides fiber and essential vitamins.",
        "Acts as a nutritious fast food.",
        "Good protein source for vegetarians."
      ],
      advantages: [
        "Low in cholesterol.",
        "Eco-friendly and sustainable.",
        "Easily digestible."
      ],
      disadvantages: [
        "Can be high in sodium.",
        "Some patties are overly processed.",
        "Not suitable for keto diets."
      ],
      components: ["Bun", "Veg Patty", "Lettuce", "Tomato", "Onion", "Sauce"]
    },
    {
      name: "Pasta Alfredo",
      image:
        "https://th.bing.com/th/id/OIP.9KowwXp8Xzfdu6JSsy5LqAHaLH?w=202&h=303&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1",
      description:
        "Creamy Italian pasta with butter, cream, and parmesan cheese for a rich flavor.",
      functions: [
        "Provides quick energy.",
        "Promotes fullness after meals.",
        "Acts as comfort food."
      ],
      advantages: [
        "Rich in calcium.",
        "Can be combined with veggies or chicken.",
        "Easy to prepare."
      ],
      disadvantages: [
        "High in calories.",
        "Contains heavy cream.",
        "Not suitable for lactose intolerant people."
      ],
      components: ["Pasta", "Cream", "Butter", "Cheese", "Garlic"]
    },
    {
      name: "Caesar Salad",
      image:
        "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80",
      description:
        "Fresh salad made with lettuce, croutons, parmesan cheese, and Caesar dressing.",
      functions: [
        "Aids digestion.",
        "Boosts immunity.",
        "Promotes hydration."
      ],
      advantages: [
        "Low in calories.",
        "High in fiber.",
        "Improves metabolism."
      ],
      disadvantages: [
        "Dressing may contain excess fat.",
        "Not filling for heavy meals.",
        "Needs fresh storage."
      ],
      components: ["Lettuce", "Croutons", "Parmesan", "Caesar Dressing"]
    },
    {
      name: "Chocolate Cake",
      image:
        "https://cdnnew.igp.com/f_auto,q_auto,t_pnopt12prodlp/products/p-crunchy-kit-kat-chocolate-cake-111198-m.jpg",
      description:
        "Soft and moist cake made with rich cocoa and creamy frosting for dessert lovers.",
      functions: [
        "Provides instant energy.",
        "Improves mood.",
        "Serves as a celebratory food."
      ],
      advantages: [
        "Rich taste and texture.",
        "Boosts serotonin levels.",
        "Good source of iron."
      ],
      disadvantages: [
        "High in sugar and fat.",
        "May cause weight gain.",
        "Not suitable for diabetics."
      ],
      components: ["Flour", "Cocoa", "Eggs", "Sugar", "Butter", "Frosting"]
    },
    {
      name: "Paneer Tikka",
      image:
        "https://s-media-cache-ak0.pinimg.com/originals/dd/30/f0/dd30f03c659a53612159774c3f8a4f60.jpg",
      description:
        "Spicy grilled cubes of paneer marinated in yogurt and Indian spices.",
      functions: [
        "Provides protein for vegetarians.",
        "Enhances bone health.",
        "Serves as a delicious appetizer."
      ],
      advantages: [
        "Rich in calcium.",
        "High in protein.",
        "Low in carbohydrates."
      ],
      disadvantages: [
        "May be spicy for some people.",
        "High in saturated fat.",
        "Should be eaten fresh."
      ],
      components: ["Paneer", "Yogurt", "Spices", "Capsicum", "Onion"]
    },
    {
      name: "Fruit Smoothie",
      image:
        "https://www.evolvingtable.com/wp-content/uploads/2022/12/How-to-Make-Smoothie-1.jpg",
      description:
        "A refreshing blend of fruits and milk or yogurt packed with vitamins and minerals.",
      functions: [
        "Boosts immunity.",
        "Keeps body hydrated.",
        "Acts as a meal replacement."
      ],
      advantages: [
        "Rich in nutrients.",
        "Natural sugar source.",
        "Easy to digest."
      ],
      disadvantages: [
        "May contain added sugar.",
        "Can spike blood sugar.",
        "Needs refrigeration."
      ],
      components: ["Banana", "Strawberry", "Milk", "Honey", "Ice"]
    },
    {
      name: "Grilled Sandwich",
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      description:
        "Crispy sandwich filled with cheese, veggies, and toasted bread.",
      functions: [
        "Serves as a quick meal.",
        "Provides instant energy.",
        "Satisfies hunger on the go."
      ],
      advantages: [
        "Easy to make.",
        "Customizable fillings.",
        "Portable snack."
      ],
      disadvantages: [
        "Can be high in carbs.",
        "Too much cheese adds fat.",
        "Not suitable for gluten-free diets."
      ],
      components: ["Bread", "Cheese", "Veggies", "Butter", "Spices"]
    },
    {
      name: "Chicken Biryani",
      image:
        "https://assets.unileversolutions.com/recipes-v2/242089.jpg",
      description:
        "Aromatic rice dish layered with spiced chicken and saffron-infused basmati rice.",
      functions: [
        "Provides protein and carbs.",
        "Boosts energy.",
        "Serves as a complete meal."
      ],
      advantages: [
        "Rich in flavor.",
        "Nutritious and filling.",
        "Balanced dish."
      ],
      disadvantages: [
        "High in calories.",
        "Can be spicy for some.",
        "Contains oil and fat."
      ],
      components: ["Chicken", "Rice", "Spices", "Yogurt", "Onion"]
    },
    {
      name: "Sushi Rolls",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.qdMk2rMW696AKRQUs2B4AAHaHa?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      description:
        "Japanese dish made with vinegared rice, fish, and vegetables wrapped in seaweed.",
      functions: [
        "Provides omega-3 fatty acids.",
        "Improves heart health.",
        "Light and filling."
      ],
      advantages: [
        "Low in calories.",
        "Rich in protein.",
        "Supports brain function."
      ],
      disadvantages: [
        "Raw fish risk if not fresh.",
        "Not suitable for everyone.",
        "Can be expensive."
      ],
      components: ["Rice", "Seaweed", "Fish", "Avocado", "Soy Sauce"]
    }
  ];

  return (
    <div className="about-page">
      <h1 className="about-title">🍴 About Our Delicious Food Items 🍴</h1>
      <div className="food-grid">
        {foods.map((item, index) => (
          <div key={index} className="food-card">
            <img src={item.image} alt={item.name} className="food-image" />
            <h2>{item.name}</h2>
            <p className="description">{item.description}</p>

            <div className="details">
              <h4>⚙️ Functions</h4>
              <ul>
                {item.functions.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <h4>✅ Advantages</h4>
              <ul>
                {item.advantages.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>

              <h4>⚠️ Disadvantages</h4>
              <ul>
                {item.disadvantages.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>

              <h4>🍅 Components</h4>
              <ul className="components">
                {item.components.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
