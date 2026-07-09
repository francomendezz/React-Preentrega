import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebase/config";

function ProductForm({
  productoEditar,
  setProductoEditar,
  cargarProductos,
}) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState("");

  const formatearAFormatoLocal = (valor) => {
    if (!valor && valor !== 0) return "";

    let cadena = valor.toString();
    if (!cadena.includes(",") && cadena.includes(".")) {
      cadena = cadena.replace(".", ",");
    }

    let partes = cadena.split(',');
    let parteEntera = partes[0].replace(/\D/g, ''); 
    let parteDecimal = partes[1];

    parteEntera = parteEntera.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    if (parteDecimal !== undefined) {
      return parteEntera + ',' + parteDecimal.replace(/\D/g, '').slice(0, 2);
    }
    
    return parteEntera;
  };

  const limpiarFormatoANumero = (valorTexto) => {
    if (!valorTexto) return 0;
    const limpio = valorTexto.toString().replace(/\./g, "").replace(",", ".");
    return parseFloat(limpio) || 0;
  };

  useEffect(() => {
    if (productoEditar) {
      setNombre(productoEditar.nombre);
      setPrecio(formatearAFormatoLocal(productoEditar.precio));
      setImagen(productoEditar.imagen || "");
    }
  }, [productoEditar]);

  const guardarProducto = async (e) => {
    e.preventDefault();

    if (nombre.trim() === "") {
      alert("El nombre es obligatorio");
      return;
    }

    const precioNumerico = limpiarFormatoANumero(precio);

    if (precioNumerico <= 0) {
      alert("El precio debe ser mayor a 0");
      return;
    }

    try {
      if (productoEditar) {
        await updateDoc(
          doc(db, "productos", productoEditar.id),
          {
            nombre,
            precio: precioNumerico,
            imagen,
          }
        );
        alert("Producto actualizado");
        setProductoEditar(null);
      } else {
        await addDoc(collection(db, "productos"), {
          nombre,
          precio: precioNumerico,
          imagen,
        });
        alert("Producto agregado");
      }

      setNombre("");
      setPrecio("");
      setImagen("");
      cargarProductos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={guardarProducto}>
      <h3>
        {productoEditar ? "Editar producto" : "Agregar producto"}
      </h3>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Precio (ej: 340.540,32)"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        onBlur={(e) => setPrecio(formatearAFormatoLocal(e.target.value))}
      />

      <br /><br />

      <input
        type="text"
        placeholder="URL de la imagen"
        value={imagen}
        onChange={(e) => setImagen(e.target.value)}
      />

      <br /><br />

      <button type="submit">
        {productoEditar ? "Actualizar" : "Guardar"}
      </button>

      {productoEditar && (
        <>
          {" "}
          <button
            type="button"
            onClick={() => {
              setProductoEditar(null);
              setNombre("");
              setPrecio("");
              setImagen("");
            }}
          >
            Cancelar
          </button>
        </>
      )}
    </form>
  );
}

export default ProductForm;