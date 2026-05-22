import { useContext } from "react"
import { CartContext } from "../../context/CartContext"

function Item({ nombre, precio }) {

  const { addToCart } = useContext(CartContext)

  const producto = {
    nombre,
    precio
  }

  return (
    <div className="producto-card">

      <h3>{nombre}</h3>

      <p>Precio: ${precio}</p>

      <button onClick={() => addToCart(producto)}>
        Agregar al carrito
      </button>

    </div>
  )
}

export default Item