import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

import ProductForm from "../components/products/ProductForm";
import ProductTable from "../components/products/ProductTable";

function Admin() {

  const [productos, setProductos] = useState([]);
  const [productoEditar, setProductoEditar] = useState(null);

  const cargarProductos = async () => {
    try {

      const querySnapshot = await getDocs(collection(db, "productos"));

      const listaProductos = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProductos(listaProductos);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  return (
    <div>

      <h2>Administración de Productos</h2>

      <Link to="/admin/cupones">
        <button>Administrar Cupones</button>
      </Link>

      <br /><br />

      <ProductForm
        productoEditar={productoEditar}
        setProductoEditar={setProductoEditar}
        cargarProductos={cargarProductos}
      />

      <hr />

      <ProductTable
        productos={productos}
        setProductoEditar={setProductoEditar}
        cargarProductos={cargarProductos}
      />

    </div>
  );
}

export default Admin;