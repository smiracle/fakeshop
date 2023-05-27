import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../redux/actions/orderActions";
import { formatCurrency, getParsedDate as formatDate } from "../Utility";

const Orders = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.order.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return !orders || orders.length === 0 ? (
    <div className="content content-inner">
      <h2>No Orders Have Been Placed Yet</h2>
    </div>
  ) : (
    <div className="content content-inner">
      <h2>Orders (This data is persistent!)</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>DATE</th>
            <th>TOTAL</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>ADDRESS</th>
            <th>ITEMS</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order._id}</td>
              <td>{formatDate(order.createdAt)}</td>
              <td> {formatCurrency(order.total)}</td>
              <td>{order.name}</td>
              <td>{order.email}</td>
              <td>{order.address}</td>
              <td>
                {order.cartItems.map((item) => (
                  <div>
                    {item.count} {" x "} {item.title}
                  </div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
