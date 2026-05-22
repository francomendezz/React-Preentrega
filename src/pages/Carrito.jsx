import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Carrito() {

  const { cart } = useContext(CartContext)

  return (
    <div>

      <h2>Carrito</h2>

      {
        cart.map((producto, index) => (

          <div key={index}>
            <h3>{producto.nombre}</h3>
            <p>${producto.precio}</p>
          </div>

        ))
      }

    </div>
  )
}

export default Carrito