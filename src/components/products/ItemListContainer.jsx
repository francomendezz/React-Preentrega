import { useEffect, useState } from "react";
import Item from "./Item";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosRef = collection(db, "productos");

        const snapshot = await getDocs(productosRef);

        const listaProductos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProductos(listaProductos);
      } catch (error) {
        console.log(error);
        setError("Error al cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    obtenerProductos();
  }, []);

  if (loading) {
    return <h2>Cargando productos...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h2 className="productos-titulo">
        Productos
      </h2>

      <div className="productos-container">
        {productos.map((producto) => (
          <Item
            key={producto.id}
            id={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            imagen={producto.imagen}
          />
        ))}
      </div>
    </div>
  );
}

export default ItemListContainer;