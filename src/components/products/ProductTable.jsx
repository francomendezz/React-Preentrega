import {
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase/config";

function ProductTable({
  productos,
  setProductoEditar,
  cargarProductos,
}) {

  const eliminarProducto = async (id) => {

    const confirmar = window.confirm(
      "¿Seguro que desea eliminar este producto?"
    );

    if (!confirmar) return;

    try {

      await deleteDoc(doc(db, "productos", id));

      cargarProductos();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div>

      <h3>Lista de productos</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {productos.length === 0 ? (

            <tr>
              <td colSpan="3">
                No hay productos.
              </td>
            </tr>

          ) : (

            productos.map((producto) => (

              <tr key={producto.id}>

                <td>{producto.nombre}</td>

                <td>${producto.precio}</td>

                <td>

                  <button
                    onClick={() => setProductoEditar(producto)}
                  >
                    Editar
                  </button>

                  {" "}

                  <button
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default ProductTable;