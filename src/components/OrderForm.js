import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../redux/actions/orderActions";
import { formatCurrency } from "../Utility";
import { Link } from "react-router-dom";
import Button from "./Button";

const OrderForm = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@doe");
  const [address, setAddress] = useState("1234 Fake Street");

  const total = cartItems.reduce((a, c) => a + c.price * c.count, 0);
  const dispatch = useDispatch();

  const placeOrder = (e) => {
    const order = {
      name: name,
      email: email,
      address: address,
      cartItems: cartItems,
      total: total,
    };
    dispatch(createOrder(order));
    setSubmitted(true);
  };

  return submitted ? (
    <div className="content content-inner">
      <h2>Your order has been placed successfully.</h2>
      <Link to={"/"}>
        <Button>Return to Shop</Button>
      </Link>
    </div>
  ) : (
    <div className="content content-inner">
      <div className="place-order-container">
        <h1>Place Order</h1>
        <div>
          <label className="label-spacing">Email: </label>
          <input name="email" type="email" value={email} required onChange={(e) => setEmail(e.target.value)}></input>
        </div>
        <div>
          <label className="label-spacing">Name: </label>
          <input name="name" type="text" value={name} required onChange={(e) => setName(e.target.value)}></input>
        </div>
        <div>
          <label className="label-spacing">Address: </label>
          <input
            name="address"
            type="text"
            value={address}
            required
            onChange={(e) => setAddress(e.target.value)}
          ></input>
          <div className="place-order-bottom">
            <div className="left-flex">
              <Link to={"/shopping-cart"}>
                <Button>Back</Button>
              </Link>
            </div>
            <div className="right-flex">
              <div style={{ marginRight: "20px" }}>Order total: {formatCurrency(total)}</div>
              <Button onClick={placeOrder}>Place Order</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrderForm;
