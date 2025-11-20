import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrderDetails } from "../actions/orderActions";
import Loader from "../components/Loader";
import Message from "../components/Message";

const OrderScreen = ({ match }) => {
  const orderId = match.params.id;

  const dispatch = useDispatch();

  const orderDetails = useSelector((state) => state.orderDetails);
  const { order, loading, error } = orderDetails;

  useEffect(() => {
    dispatch(getOrderDetails(orderId));
  }, [dispatch, orderId]);

  return loading ? (
    <Loader />
  ) : error ? (
    <Message variant="danger">{error}</Message>
  ) : (
    <div>
      <h1>Order {order._id}</h1>
      <h2>Order Confirmed Successfully 🎉</h2>

      <h3>Shipping</h3>
      <p>
        <strong>Name: </strong> {order.user.name} <br />
        <strong>Email: </strong> {order.user.email} <br />
        <strong>Address: </strong> {order.shippingAddress.address},{" "}
        {order.shippingAddress.city},{" "}
        {order.shippingAddress.postalCode},{" "}
        {order.shippingAddress.country}
      </p>

      <h3>Payment Method</h3>
      <p>{order.paymentMethod}</p>

      <h3>Order Items</h3>
      {order.orderItems.map((item) => (
        <p key={item.product}>
          {item.name} × {item.qty} = ₹{item.price * item.qty}
        </p>
      ))}

      <h3>Total Price</h3>
      <p>₹{order.totalPrice}</p>
    </div>
  );
};

export default OrderScreen;
