import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('beatstore_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('beatstore_cart', JSON.stringify(cart));
  }, [cart]);

  // Agregar producto o incrementar cantidad si ya existe
  const addToCart = (item, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((prod) => prod.id === item.id);
      if (existingItem) {
        return prevCart.map((prod) =>
          prod.id === item.id
            ? { ...prod, quantity: prod.quantity + quantity }
            : prod
        );
      }
      return [...prevCart, { ...item, quantity }];
    });
  };

  // Incrementar en 1 la cantidad de un producto
  const incrementQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((prod) =>
        prod.id === id ? { ...prod, quantity: prod.quantity + 1 } : prod
      )
    );
  };

  // Decrementar en 1 la cantidad (si llega a 0, lo elimina)
  const decrementQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((prod) =>
          prod.id === id ? { ...prod, quantity: prod.quantity - 1 } : prod
        )
        .filter((prod) => prod.quantity > 0)
    );
  };

  // Eliminar un producto del carrito
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((prod) => prod.id !== id));
  };

  // Vaciar el carrito completo
  const clearCart = () => setCart([]);

  // Cantidad total de productos (para el CartWidget)
  const getTotalQuantity = () => {
    return cart.reduce((total, prod) => total + prod.quantity, 0);
  };

  // Precio total de la compra
  const getTotalPrice = () => {
    return cart.reduce((total, prod) => total + prod.price * prod.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        incrementQuantity,
        decrementQuantity,
        removeFromCart,
        clearCart,
        getTotalQuantity,
        getTotalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
};