import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty!</h2>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                padding: "15px",
                background: "#f3f4f6",
                borderRadius: "10px",
                gap: "20px",
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                style={{ width: "90px", height: "120px", objectFit: "contain" }}
              />

              <div style={{ flex: 1 }}>
                <h3>{item.title}</h3>
                <p>₹{item.price}</p>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{ background: "red", color: "white", padding: "8px 12px" }}
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>
        </div>
      )}
    </div>
  );
}
