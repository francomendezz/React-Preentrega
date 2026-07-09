import { useState, useEffect } from "react";
import { db } from "../../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

function GestionCupones() {
  const [codigo, setCodigo] = useState("");
  const [descuento, setDescuento] = useState("");
  const [cupones, setCupones] = useState([]);

  const obtenerCupones = async () => {
    try {
      const respuesta = await getDocs(collection(db, "cupones"));

      const lista = respuesta.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCupones(lista);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    obtenerCupones();
  }, []);

  const crearCupon = async (e) => {
    e.preventDefault();

    if (!codigo || !descuento) {
      alert("Complete todos los campos");
      return;
    }

    const porcentaje = Number(descuento);

    if (porcentaje < 1 || porcentaje > 100) {
      alert("El descuento debe estar entre 1 y 100");
      return;
    }

    try {
      await addDoc(collection(db, "cupones"), {
        codigo,
        descuento: porcentaje,
      });

      setCodigo("");
      setDescuento("");

      obtenerCupones();
    } catch (error) {
      console.error(error);
    }
  };

  const eliminarCupon = async (id) => {
    if (!window.confirm("¿Eliminar este cupón?")) return;

    try {
      await deleteDoc(doc(db, "cupones", id));

      obtenerCupones();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Administración de Cupones</h2>

      <form onSubmit={crearCupon}>
        <input
          type="text"
          placeholder="Código"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Descuento (%)"
          min="1"
          max="100"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">
          Crear Cupón
        </button>
      </form>

      <hr />

      <h3>Listado de Cupones</h3>

      {cupones.length === 0 ? (
        <p>No hay cupones creados.</p>
      ) : (
        cupones.map((cupon) => (
          <div
            key={cupon.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>
              <strong>Código:</strong> {cupon.codigo}
            </p>

            <p>
              <strong>Descuento:</strong> {cupon.descuento}%
            </p>

            <button onClick={() => eliminarCupon(cupon.id)}>
              Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default GestionCupones;