// import React from "react";
// import { BrowserRouter as Router, Route } from "react-router-dom";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import ProtectedRoute from "./components/ProtectedRoute";
// import HomeScreen from "./screens/HomeScreen";
// import ProductScreen from "./screens/ProductScreen";
// import CartScreen from "./screens/CartScreen";
// import LoginScreen from "./screens/LoginScreen";
// import RegisterScreen from "./screens/RegisterScreen";
// import ShippingScreen from "./screens/ShippingScreen";
// import PaymentScreen from "./screens/PaymentScreen";
// import { useSelector } from "react-redux";
// import { Redirect } from "react-router-dom";
// import PlaceOrderScreen from "./screens/PlaceOrderScreen";

// import { Container } from "react-bootstrap";

// const App = () => {
//   const userLogin = useSelector((state) => state.userLogin);
//   const { userInfo } = userLogin;

//   // If NOT logged in → Always redirect to login
//   if (!userInfo) {
//     return <Redirect to="/login" />;
//   }
//   return (
//     <Router>
//       <Header />
//       <main className="py-3">
//         <Container>
//           <Route path="/register" component={RegisterScreen} />
//           <Route path="/login" component={LoginScreen} />
//           <Route path="/product/:id" component={ProductScreen} />
//           <Route path="/cart/:id?" component={CartScreen} />
//           <Route path="/shipping" component={ShippingScreen } />
//           <Route path="/payment" component={PaymentScreen} />
//           <Route path="/placeorder" component={PlaceOrderScreen} />

//           <ProtectedRoute path="/shipping" component={ShippingScreen} />
//           <ProtectedRoute path="/payment" component={PaymentScreen} />
//           <ProtectedRoute path="/placeorder" component={PlaceOrderScreen} />

//           <Route path="/" component={HomeScreen} exact />
//         </Container>
//       </main>
//       <Footer />
//     </Router>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import CartScreen from "./screens/CartScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ShippingScreen from "./screens/ShippingScreen";
import PaymentScreen from "./screens/PaymentScreen";
import PlaceOrderScreen from "./screens/PlaceOrderScreen";
import OrderScreen from "./screens/OrderScreen";


import PrivateRoute from "./components/PrivateRoute"; // <-- IMPORTANT
import { Container } from "react-bootstrap";

const App = () => {
  return (
    <Router>
      <Header />

      <main className="py-3">
        <Container>

          {/* PUBLIC ROUTES */}
          <Route path="/login" component={LoginScreen} />
          <Route path="/register" component={RegisterScreen} />
          <Route path="/product/:id" component={ProductScreen} />
          <Route path="/cart/:id?" component={CartScreen} />
          <Route path="/order/:id" component={OrderScreen} />
          {/* PRIVATE ROUTES */}
          <PrivateRoute path="/shipping" component={ShippingScreen} />
          <PrivateRoute path="/payment" component={PaymentScreen} />
          <PrivateRoute path="/placeorder" component={PlaceOrderScreen} />

          {/* HOME IS ALSO PROTECTED → forces login first */}
          <PrivateRoute path="/" component={HomeScreen} exact />

        </Container>
      </main>

      <Footer />
    </Router>
  );
};

export default App;

