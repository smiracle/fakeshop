import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removeFromCart, setCountOnCartItem } from "../redux/actions/cartActions";
import { formatCurrency } from "../Utility";
import Button from "./Button";

const ShoppingCartItem = (props) => {
  const [count, setCount] = useState(props.count);

  const dispatch = useDispatch();

  const handleSetCountOnCartItem = (e) => {
    setCount(e.target.value);
    dispatch(setCountOnCartItem(parseInt(e.target.value), props._id));
  };

  return (
    <div className="cards">
      <div className="product-card">
        <div>
          <img className="card-image" src={props.image} alt={props.title} />
        </div>
        <div>
          <div>{props.title}</div>
          <div>{props.category}</div>
          <div>
            {" "}
            {formatCurrency(props.price)} x {count}
            {" = "}
            {formatCurrency(props.price * count)}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="left-flex">
            <div style={{ marginRight: "20px" }}>Quantity: </div>
            <select
              defaultValue={count.toString()}
              onChange={(e) => handleSetCountOnCartItem(e)}
              style={{ width: "50px" }}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
            </select>{" "}
          </div>
          <div className="right-flex">
            <Button onClick={() => dispatch(removeFromCart(props))}>Remove Item</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartItem;
