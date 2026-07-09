import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Carrito() {

  const {
    cart,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  const total = cart.reduce(
    (acumulado, producto) =>
      acumulado + producto.precio * producto.cantidad,
    0
  );

  return (
    <div>

      <h2>Carrito</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          {cart.map((producto) => (

            <div key={producto.id} className="carrito-item">
              <h3>{producto.nombre}</h3>

              <p>Precio: ${producto.precio}</p>

              <p>Cantidad: {producto.cantidad}</p>

              <p>
                Subtotal: ${producto.precio * producto.cantidad}
              </p>

              <button onClick={() => removeFromCart(producto.id)}>
                Eliminar
              </button>

            </div>

          ))}

          <hr />

          <div className="total-carrito">
            <p>Total a pagar</p>
            <h3>${total}</h3>
          </div>

          <button className="vaciar-carrito" onClick={clearCart}>
            Vaciar carrito
          </button>
        </>
      )}

    </div>
  );
}

export default Carrito;