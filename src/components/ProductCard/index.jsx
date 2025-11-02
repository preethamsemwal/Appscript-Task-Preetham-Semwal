import React from "react";
import Heart from "../../assets/heart.png";
import "./index.css";

const ProductCard = ({ product }) => {
  const truncateTitle = (title) =>
    title.length > 23 ? `${title.slice(0, 23)}...` : title;

  return (
    <li className="product-card">
      <img
        className="product-image"
        src={product.image}
        alt={`Image of ${product.title}`}
      />

      <h2>{truncateTitle(product.title)}</h2>
      <div className="flex">
        <p>
          <span>Sign in </span>or Create an account to see pricing
        </p>
        <img className="heart-icon" src={Heart} alt="Add to wishlist" />
      </div>
    </li>
  );
};

export default ProductCard;
