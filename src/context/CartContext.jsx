import React, { createContext, useContext, useState, useMemo, useCallback } from "react";

/**
 * Cart state shape: { [productId]: { id, qty, price, title, ... } }
 * You can also choose a simpler map productId -> qty. Using objects here
 * lets CheckoutPage render item details easily.
 */

/* ---------- Contexts (split) ---------- */
const CartStateContext = createContext(null);   // for cartItems + derived values
const CartActionsContext = createContext(null); // for add/remove/clear functions

/* ---------- Custom hooks ---------- */
export const useCartState = () => {
  const ctx = useContext(CartStateContext);
  if (!ctx) throw new Error("useCartState must be used within CartProvider");
  return ctx;
};

export const useCartActions = () => {
  const ctx = useContext(CartActionsContext);
  if (!ctx) throw new Error("useCartActions must be used within CartProvider");
  return ctx;
};

/* Optional combined hook */
export const useCart = () => ({ ...useCartState(), ...useCartActions() });

/* ---------- Provider ---------- */
export function CartProvider({ children, initialItems = {} }) {
  const [cartItems, setCartItems] = useState(initialItems); // object keyed by productId

  /* addItem(product, qty) - product can be id or object */
  const addItem = useCallback((product, quantity = 1) => {
    setCartItems((prev) => {
      const id = typeof product === "string" || typeof product === "number" ? String(product) : String(product.id);
      const existing = prev[id];

      const itemObj = typeof product === "object" && product !== null
        ? { id, title: product.title ?? "", price: product.price ?? 0, ...product }
        : { id, title: "", price: 0 };

      const newQty = (existing ? existing.qty : 0) + quantity;
      return {
        ...prev,
        [id]: { ...itemObj, qty: newQty }
      };
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setCartItems((prev) => {
      const id = String(productId);
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const updateItemQty = useCallback((productId, qty) => {
    setCartItems((prev) => {
      const id = String(productId);
      if (!prev[id]) return prev; // or add new
      if (qty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...prev[id], qty } };
    });
  }, []);

  const clearCart = useCallback(() => setCartItems({}), []);

  /* ---------- Derived memoized values ---------- */
  const totalItemCount = useMemo(() => {
    // sum quantities
    return Object.values(cartItems).reduce((acc, item) => acc + (item.qty || 0), 0);
  }, [cartItems]);

  const totalPrice = useMemo(() => {
    return Object.values(cartItems).reduce((acc, item) => acc + (item.qty || 0) * (item.price || 0), 0);
  }, [cartItems]);

  /* Provide state/derived and actions separately to minimize re-renders */
  const stateValue = useMemo(() => ({ cartItems, totalItemCount, totalPrice }), [cartItems, totalItemCount, totalPrice]);
  const actionsValue = useMemo(() => ({ addItem, removeItem, updateItemQty, clearCart }), [addItem, removeItem, updateItemQty, clearCart]);

  return (
    <CartStateContext.Provider value={stateValue}>
      <CartActionsContext.Provider value={actionsValue}>
        {children}
      </CartActionsContext.Provider>
    </CartStateContext.Provider>
  );
}
