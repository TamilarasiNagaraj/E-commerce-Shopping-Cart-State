import React from "react";
import { CartProvider } from "./context/CartContext";
import CartIcon from "./components/CartIcon";
import ProductCard from "./components/ProductCard";
import CheckoutPage from "./components/CheckoutPage";

/* Demo product list */
const PRODUCTS = [
  { id: "p1", title: "Solar Panel 320W", price: 8999 },
  { id: "p2", title: "Inverter 3kW", price: 25999 },
  { id: "p3", title: "Battery 150Ah", price: 19999 },
];

export default function App() {
  return (
    <CartProvider>
      <header style={{ display: "flex", justifyContent: "space-between", padding: 16 }}>
        <h1>Shop</h1>
        <CartIcon />
      </header>

      <main style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, padding: 16 }}>
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </main>

      <section style={{ padding: 16, borderTop: "1px solid #eee" }}>
        <CheckoutPage />
      </section>
    </CartProvider>
  );
}
