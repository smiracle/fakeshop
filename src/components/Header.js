import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cart = useSelector((state) => state.cart.cartItems);
  const total = cart.reduce((a, c) => a + c.count, 0);
  return (
    <header className="nav-outer">
      <div className="nav-inner">
        <div className="nav-logo">
          <Link to={"/"}>Steven's Fake Shop</Link>
        </div>
        <div className="nav-links">
          <Link to={"orders"} className="nav-link-margin">
            Orders
          </Link>
          <Link to={"shopping-cart"} className="nav-link-margin">
            Shopping Cart ({total})
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
