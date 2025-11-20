


// import React, { useEffect } from "react";
// import { Button, Row, Col, ListGroup, Image, Card } from "react-bootstrap";
// import { useSelector } from "react-redux";
// import { Link, useHistory } from "react-router-dom"; // <-- useHistory
// import axios from "axios";
// import Message from "../components/Message";

// const PlaceOrderScreen = () => {
//   const history = useHistory(); // <-- history instead of useNavigate

//   const cart = useSelector((state) => state.cart);
//   const { userInfo } = useSelector((state) => state.userLogin);

//   // Redirect if no shipping or payment
//   useEffect(() => {
//     if (!cart.shippingAddress?.address) history.push("/shipping");
//     else if (!cart.paymentMethod) history.push("/payment");
//   }, [cart, history]);

//   // PRICE CALCULATIONS
//   const addDecimals = (num) => (Math.round(num * 100) / 100).toFixed(2);

//   cart.itemsPrice = addDecimals(
//     cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
//   );
//   cart.shippingPrice = addDecimals(cart.itemsPrice > 500 ? 0 : 50);
//   cart.taxPrice = addDecimals(Number((0.18 * cart.itemsPrice).toFixed(2)));
//   cart.totalPrice = (
//     Number(cart.itemsPrice) +
//     Number(cart.shippingPrice) +
//     Number(cart.taxPrice)
//   ).toFixed(2);

//   // PLACE ORDER HANDLER
//   const placeOrderHandler = async () => {
//     try {
//       if (!userInfo) {
//         alert("You must be logged in to place an order");
//         history.push("/login");
//         return;
//       }

//       const order = {
//         orderItems: cart.cartItems,
//         shippingAddress: cart.shippingAddress,
//         paymentMethod: cart.paymentMethod,
//         itemsPrice: cart.itemsPrice,
//         shippingPrice: cart.shippingPrice,
//         taxPrice: cart.taxPrice,
//         totalPrice: cart.totalPrice,
//       };

//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${userInfo.token}`,
//         },
//       };

//       const { data } = await axios.post("/api/orders", order, config);

//       history.push(`/order/${data._id}`); // <-- redirect
//     } catch (error) {
//       alert(
//         error.response?.data.message
//           ? error.response.data.message
//           : error.message
//       );
//     }
//   };

//   return (
//     <>
//       <Row>
//         <Col md={8}>
//           <ListGroup variant="flush">
//             {/* SHIPPING */}
//             <ListGroup.Item>
//               <h2>Shipping</h2>
//               <p>
//                 <strong>Address: </strong>
//                 {cart.shippingAddress.address},{" "}
//                 {cart.shippingAddress.city},{" "}
//                 {cart.shippingAddress.postalCode},{" "}
//                 {cart.shippingAddress.country}
//               </p>
//             </ListGroup.Item>

//             {/* PAYMENT */}
//             <ListGroup.Item>
//               <h2>Payment Method</h2>
//               <strong>Method: </strong>
//               {cart.paymentMethod}
//             </ListGroup.Item>

//             {/* ORDER ITEMS */}
//             <ListGroup.Item>
//               <h2>Order Items</h2>
//               {cart.cartItems.length === 0 ? (
//                 <Message>Your cart is empty</Message>
//               ) : (
//                 <ListGroup variant="flush">
//                   {cart.cartItems.map((item, index) => (
//                     <ListGroup.Item key={index}>
//                       <Row>
//                         <Col md={2}>
//                           <Image
//                             src={item.image}
//                             alt={item.name}
//                             fluid
//                             rounded
//                           />
//                         </Col>
//                         <Col>
//                           <Link to={`/product/${item.product}`}>
//                             {item.name}
//                           </Link>
//                         </Col>
//                         <Col md={4}>
//                           {item.qty} x ₹{item.price} = ₹{item.qty * item.price}
//                         </Col>
//                       </Row>
//                     </ListGroup.Item>
//                   ))}
//                 </ListGroup>
//               )}
//             </ListGroup.Item>
//           </ListGroup>
//         </Col>

//         {/* ORDER SUMMARY */}
//         <Col md={4}>
//           <Card>
//             <ListGroup variant="flush">
//               <ListGroup.Item>
//                 <h2>Order Summary</h2>
//               </ListGroup.Item>

//               <ListGroup.Item>
//                 <Row>
//                   <Col>Items</Col>
//                   <Col>₹{cart.itemsPrice}</Col>
//                 </Row>
//               </ListGroup.Item>

//               <ListGroup.Item>
//                 <Row>
//                   <Col>Shipping</Col>
//                   <Col>₹{cart.shippingPrice}</Col>
//                 </Row>
//               </ListGroup.Item>

//               <ListGroup.Item>
//                 <Row>
//                   <Col>Tax (18%)</Col>
//                   <Col>₹{cart.taxPrice}</Col>
//                 </Row>
//               </ListGroup.Item>

//               <ListGroup.Item>
//                 <Row>
//                   <Col>Total</Col>
//                   <Col>₹{cart.totalPrice}</Col>
//                 </Row>
//               </ListGroup.Item>

//               {/* PLACE ORDER BUTTON */}
//               <ListGroup.Item>
//                 <Button
//                   type="button"
//                   className="btn-block w-100"
//                   disabled={cart.cartItems.length === 0}
//                   onClick={placeOrderHandler}
//                 >
//                   Place Order
//                 </Button>
//               </ListGroup.Item>
//             </ListGroup>
//           </Card>
//         </Col>
//       </Row>
//     </>
//   );
// };

// export default PlaceOrderScreen;


import React, { useEffect, useState } from "react";
import { Button, Row, Col, ListGroup, Image, Card, Modal } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import axios from "axios";
import Message from "../components/Message";

const PlaceOrderScreen = () => {
  const history = useHistory();
  const [showSuccess, setShowSuccess] = useState(false);

  const cart = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.userLogin);

  // Redirect if no shipping or payment
  useEffect(() => {
    if (!cart.shippingAddress?.address) history.push("/shipping");
    else if (!cart.paymentMethod) history.push("/payment");
  }, [cart, history]);

  // PRICE CALCULATIONS
  const addDecimals = (num) => (Math.round(num * 100) / 100).toFixed(2);

  cart.itemsPrice = addDecimals(
    cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );
  cart.shippingPrice = addDecimals(cart.itemsPrice > 500 ? 0 : 50);
  cart.taxPrice = addDecimals(Number((0.18 * cart.itemsPrice).toFixed(2)));
  cart.totalPrice = (
    Number(cart.itemsPrice) +
    Number(cart.shippingPrice) +
    Number(cart.taxPrice)
  ).toFixed(2);

  // PLACE ORDER HANDLER
  const placeOrderHandler = async () => {
    try {
      if (!userInfo) {
        alert("You must be logged in to place an order");
        history.push("/login");
        return;
      }

      const order = {
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      };

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.post("/api/orders", order, config);

      // 🔥 SHOW SUCCESS POPUP
      setShowSuccess(true);

      // 🔥 redirect to order page after 2 seconds
      setTimeout(() => {
        history.push(`/order/${data._id}`);
      }, 2000);

    } catch (error) {
      alert(
        error.response?.data.message
          ? error.response.data.message
          : error.message
      );
    }
  };

  return (
    <>
      <Row>
        <Col md={8}>
          <ListGroup variant="flush">

            {/* SHIPPING */}
            <ListGroup.Item>
              <h2>Shipping</h2>
              <p>
                <strong>Address: </strong>
                {cart.shippingAddress.address},{" "}
                {cart.shippingAddress.city},{" "}
                {cart.shippingAddress.postalCode},{" "}
                {cart.shippingAddress.country}
              </p>
            </ListGroup.Item>

            {/* PAYMENT */}
            <ListGroup.Item>
              <h2>Payment Method</h2>
              <strong>Method: </strong>
              {cart.paymentMethod}
            </ListGroup.Item>

            {/* ORDER ITEMS */}
            <ListGroup.Item>
              <h2>Order Items</h2>
              {cart.cartItems.length === 0 ? (
                <Message>Your cart is empty</Message>
              ) : (
                <ListGroup variant="flush">
                  {cart.cartItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row>
                        <Col md={2}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fluid
                            rounded
                          />
                        </Col>
                        <Col>
                          <Link to={`/product/${item.product}`}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col md={4}>
                          {item.qty} x ₹{item.price} = ₹{item.qty * item.price}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>

          </ListGroup>
        </Col>

        {/* ORDER SUMMARY */}
        <Col md={4}>
          <Card>
            <ListGroup variant="flush">

              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>₹{cart.itemsPrice}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>₹{cart.shippingPrice}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Tax (18%)</Col>
                  <Col>₹{cart.taxPrice}</Col>
                </Row>
              </ListGroup.Item>

              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col>₹{cart.totalPrice}</Col>
                </Row>
              </ListGroup.Item>

              {/* PLACE ORDER BUTTON */}
              <ListGroup.Item>
                <Button
                  type="button"
                  className="btn-block w-100"
                  disabled={cart.cartItems.length === 0}
                  onClick={placeOrderHandler}
                >
                  Place Order
                </Button>
              </ListGroup.Item>

            </ListGroup>
          </Card>
        </Col>
      </Row>

      {/* SUCCESS POPUP MODAL */}
      <Modal show={showSuccess} centered>
        <Modal.Header>
          <Modal.Title>🎉 Order Placed!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Your order has been placed successfully. Redirecting...
        </Modal.Body>
      </Modal>
    </>
  );
};

export default PlaceOrderScreen;
