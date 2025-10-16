import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 120 },
  { id: 2, name: "Gaming Mouse", category: "Electronics", price: 60 },
  { id: 3, name: "Yoga Mat", category: "Fitness", price: 25 },
  { id: 4, name: "Running Shoes", category: "Fitness", price: 90 },
  { id: 5, name: "Smart Watch", category: "Electronics", price: 150 },
  { id: 6, name: "Dumbbell Set", category: "Fitness", price: 80 },
  { id: 7, name: "Leather Wallet", category: "Fashion", price: 50 },
  { id: 8, name: "Denim Jacket", category: "Fashion", price: 110 },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [recommended, setRecommended] = useState([]);

  const handleRecommend = () => {
    if (selectedCategory === "") {
      setRecommended([]);
      return;
    }
    const filtered = products.filter((p) => p.category === selectedCategory);
    setRecommended(filtered);
  };

  return (
    <div className="app">
      <h1>🛍️ E-commerce Product Recommender</h1>

      <div className="controls">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fitness">Fitness</option>
          <option value="Fashion">Fashion</option>
        </select>
        <button onClick={handleRecommend}>Recommend</button>
      </div>

      <div className="product-list">
        {recommended.length > 0 ? (
          recommended.map((item) => (
            <div key={item.id} className="product-card">
              <h3>{item.name}</h3>
              <p>{item.category}
