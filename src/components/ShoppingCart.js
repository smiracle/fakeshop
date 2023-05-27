import React from "react";
import { useSelector } from "react-redux";
import ShoppingCartItem from "./ShoppingCartItem";
import ShoppingCartHeader from "./ShoppingCartHeader";
import { Link } from "react-router-dom";
import Button from "./Button";
import { formatCurrency } from "../Utility";

const ShoppingCart = () => {
  const cart = useSelector((state) => state.cart.cartItems);
  const total = cart.reduce((a, c) => a + c.price * c.count, 0);

  return (
    <div className="content content-inner">
      <ShoppingCartHeader />
      <div className="left-flex">
        {cart.map((item, index) => (
          <ShoppingCartItem
            key={index}
            _id={item._id}
            title={item.title}
            image={item.image}
            price={item.price}
            category={item.category}
            count={item.count}
          />
        ))}
      </div>
      {cart && cart.length > 0 ? (
        <div className="right-flex">
          <div style={{ marginRight: "20px" }}>Order total: {formatCurrency(total)}</div>
          <Link to={`/order-form`}>
            {" "}
            <Button>Proceed to Checkout</Button>
          </Link>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default ShoppingCart;
