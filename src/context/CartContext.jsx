import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  const addToCart = (producto) => {

    const existe = cart.find(item => item.id === producto.id);

    if (existe) {

      setCart(
        cart.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        {
          ...producto,
          cantidad: 1,
        },
      ]);

    }

  };

  const removeFromCart = (id) => {

    setCart(
      cart.flatMap(item => {

        if (item.id !== id) return item;

        if (item.cantidad > 1) {
          return {
            ...item,
            cantidad: item.cantidad - 1,
          };
        }

        return [];

      })
    );

  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;