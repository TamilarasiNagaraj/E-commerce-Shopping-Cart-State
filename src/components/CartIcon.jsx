import React from "react";
import { useCartState } from "../context/CartContext";

export default function CartIcon() {
  const { totalItemCount } = useCartState();

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
        <path d="M7 4h-2l-1 2h-1v2h2l3.6 7.59L6.25 18a1 1 0 0 0 .93 1.41h11.5a1 1 0 0 0 .93-1.41l-2.33-3.41L20.28 6H7V4z" />
      </svg>

      {totalItemCount > 0 && (
        <span
          style={{
            position: "absolute",
            top: -6,
            right: -6,
            background: "red",
            color: "white",
            width: 20,
            height: 20,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
          }}
          aria-live="polite"
        >
          {totalItemCount}
        </span>
      )}
    </div>
  );
}
