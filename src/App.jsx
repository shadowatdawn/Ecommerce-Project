import { Routes, Route } from "react-router";
import axios from "axios";
import HomePage from "./assets/pages/HomePage.jsx";
import CheckoutPage from "./assets/pages/CheckoutPage.jsx";
import OrdersPage from "./assets/pages/OrdersPage.jsx";
import TrackingPage from "./assets/pages/TrackingPage.jsx";
import { useEffect, useState } from "react";

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("/api/cart-items?expand=product").then((response) => {
      setCart(response.data);
    });
  }, []);
  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
        <Route path="/orders" element={<OrdersPage cart={cart} />} />
        <Route path="/tracking" element={<TrackingPage cart={cart} />} />
      </Routes>
    </>
  );
}

export default App;
