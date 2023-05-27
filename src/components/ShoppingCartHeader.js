import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Button from "./Button";

const ShoppingCartHeader = () => {
  const cart = useSelector((state) => state.cart.cartItems);
  return (
    <div className="content">
      <div>
        <h1>Shopping Cart</h1>
        <Link to={"/"}>
          <Button tabIndex="1">Return to Shop</Button>
        </Link>
        {cart && cart.length > 0 ? (
          <div></div>
        ) : (
          <div className="center">
            <h3>Your Shopping Cart is Empty</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartHeader;
