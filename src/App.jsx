import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import { useSelector } from "react-redux";

const App = () => {
  const cartItems = useSelector((s) => s.cart.cartItems);
  const total = cartItems.reduce((a, b) => a + b.quantity, 0);

  return (
    <>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({total})</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  );
};

export default App;
