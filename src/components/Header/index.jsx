import React from "react";
import "./index.css";
import { IoIosArrowForward } from "react-icons/io";
import Logo from "../../assets/Logo.png";
import Heart from "../../assets/heart.png";
import Profile from "../../assets/profile.png";
import SearchIcon from "../../assets/search-normal.png";
import ShoppingBag from "../../assets/shopping-bag.png";

const Header = () => {
  return (
    <div className="header">
      <div className="header-container">
        <img src={Logo} alt="Fake Store Logo" className="header-logo" />
        <h1 className="logo-text">LOGO</h1>
        <div className="header-icons">
          <img src={SearchIcon} alt="Search" />
          <img src={Heart} alt="Wishlist" />
          <img src={ShoppingBag} alt="Cart" />
          <img src={Profile} alt="Profile" />
          <div>
            <h2 className="eng-text">ENG</h2>
            <IoIosArrowForward />

          </div>
        </div>
      </div>
      <ul class="header-options">
        <li>
          <a href="#">SHOP</a>
        </li>
        <li>
          <a href="#">SKILL</a>
        </li>
        <li>
          <a href="#">STORE</a>
        </li>
        <li>
          <a href="#">ABOUT</a>
        </li>
        <li>
          <a href="#">CONTACT US</a>
        </li>
      </ul>
    </div>

  );
};

export default Header;
