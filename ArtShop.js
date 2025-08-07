
import React from "react";
import { useState } from "react";

const products = [
  { id: 1, title: "Oak Creek Canyon", image: "/images/oak-creek.jpg", price: 125, description: "Photograph: A crisp mountain stream cutting through red rock." },
  { id: 2, title: "Twilight Birds", image: "/images/twilight-birds.jpg", price: 110, description: "Photograph: Sunset gradient sky with birds in flight." },
  { id: 3, title: "Cosmic Swirl", image: "/images/cosmic-swirl.jpg", price: 140, description: "Acrylic Painting: Swirls of pink, gold, red, and galaxy tones." },
  { id: 4, title: "Neon Dreams", image: "/images/neon-dreams.jpg", price: 150, description: "Acrylic Painting: Vivid pastel swirls of turquoise, lime, and violet." },
  { id: 5, title: "Molten Flow", image: "/images/molten-flow.jpg", price: 130, description: "Acrylic Painting: Red and blue round abstract with fluid motion." },
  { id: 6, title: "Ocean's Echo", image: "/images/oceans-echo.jpg", price: 160, description: "Acrylic Painting: Turquoise ocean vibes with gold accents." },
  { id: 7, title: "Solar Flare", image: "/images/solar-flare.jpg", price: 155, description: "Acrylic Painting: Electric yellow and purple abstract energy." }
];

export default function ArtShop() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ fontSize: '2.5rem', textAlign: 'center' }}>Christine Burgess Art & Photography</h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>Bold. Original. Yours to own.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <img src={product.image} alt={product.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <p><strong>${product.price}</strong></p>
              <button onClick={() => addToCart(product)} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '4rem', borderTop: '1px solid #ddd', paddingTop: '2rem' }}>
        <h2>Cart ({cart.length} items)</h2>
        {cart.length === 0 ? <p>Your cart is empty.</p> : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.title} - ${item.price}</li>
            ))}
          </ul>
        )}
        {cart.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <p><strong>To complete your order, send payment via:</strong></p>
            <ul>
              <li>Cash App: $ChristineBurgess</li>
              <li>Venmo: @Christine-Burgess</li>
              <li>Zelle: christineburgess32@gmail.com</li>
            </ul>
            <p>Include the name of the piece(s) in the payment notes. You’ll receive a confirmation email after payment is received.</p>
          </div>
        )}
      </div>
    </div>
  );
}
