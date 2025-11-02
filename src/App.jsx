import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import "./App.css";

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("API error:", error));
  }, []);

  return (
    <div>
      <Header />
      <div className="content-container">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          <br /> scelerisque. Dolor integer scelerisque nibh amet mi ut
          elementum dolor.
        </p>
      </div>

      <div className="product-grid">
        {products.map((each) => (
          <ProductCard product={each} key={each.id} />
        ))}
      </div>
    </div>
  );
};

export default App;
