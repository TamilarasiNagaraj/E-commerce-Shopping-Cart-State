import React from "react";
import { useCartState, useCartActions } from "../context/CartContext";

export default function CheckoutPage() {
  const { cartItems, totalPrice } = useCartState();
  const { updateItemQty, removeItem, clearCart } = useCartActions();

  const items = Object.values(cartItems);
  if (items.length === 0) {
    return <div><h2>Your cart is empty</h2></div>;
  }

  return (
    <div>
      <h2>Checkout</h2>
      <ul>
        {items.map((it) => (
          <li key={it.id} style={{ marginBottom: 12 }}>
            <strong>{it.title || it.id}</strong>
            <div>Price: ₹{(it.price || 0).toFixed(2)}</div>
            <div>
              Qty:
              <input
                type="number"
                min="0"
                value={it.qty}
                onChange={(e) => updateItemQty(it.id, Number(e.target.value))}
                style={{ width: 60, marginLeft: 8 }}
              />
            </div>
            <div>Subtotal: ₹{((it.price || 0) * (it.qty || 0)).toFixed(2)}</div>
            <button onClick={() => removeItem(it.id)}>Remove</button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
      <button onClick={clearCart}>Clear Cart</button>
      <button style={{ marginLeft: 8 }}>Proceed to Payment</button>
    </div>
  );
}
