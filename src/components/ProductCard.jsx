import React from "react";
import { useCartActions } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCartActions();

  return (
    <div style={{ border: "1px solid #eee", padding: 12, borderRadius: 8 }}>
      <h3>{product.title}</h3>
      <p>₹{product.price.toFixed(2)}</p>
      <button onClick={() => addItem(product, 1)}>Add to cart</button>
    </div>
  );
}
