import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Item({ id, nombre, precio, imagen }) {

  const { addToCart } = useContext(CartContext);

  const producto = {
    id,
    nombre,
    precio,
    imagen,
  };

  return (
    <div className="producto-card">

      <img
        src={imagen}
        alt={nombre}
        style={{
          width: "200px",
          height: "200px",
          objectFit: "contain",
        }}
      />

      <h3>{nombre}</h3>

      <p>Precio: ${precio}</p>

      <button onClick={() => addToCart(producto)}>
        Agregar al carrito
      </button>

    </div>
  );
}

export default Item;