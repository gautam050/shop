import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeQuantity, removeFromCart, clearCart } from "../features/cartSlice";

const CartPage = () => {
  const { cartItems } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const total = cartItems.reduce((a, b) => a + b.price * b.quantity, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt="" />
              <div className="cart-info">
                <h4>{item.title}</h4>
                <p>₹{item.price.toFixed(2)}</p>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(
                      changeQuantity({ id: item.id, quantity: +e.target.value })
                    )
                  }
                />
                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <strong>Total: ₹{total.toFixed(2)}</strong>
            <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
