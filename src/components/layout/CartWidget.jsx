import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function CartWidget() {

  const { cart } = useContext(CartContext);

  const cantidadTotal = cart.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  return (
    <div className="cart-widget">
      🛒 {cantidadTotal}
    </div>
  );
}

export default CartWidget;