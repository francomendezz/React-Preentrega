import { useEffect, useState } from "react"
import Item from "./Item"

function ItemListContainer() {

  const [productos, setProductos] = useState([])

  useEffect(() => {
    fetch("/productos.json")
      .then((respuesta) => respuesta.json())
      .then((data) => {
        console.log(data)
        setProductos(data)
      })
  }, [])

  return (
    <div className="productos-container">
      <h2>Productos</h2>

      {
        productos.map((producto) => (
          <Item
            key={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
          />
        ))
      }

    </div>
  )
}

export default ItemListContainer