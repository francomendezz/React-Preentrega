import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Perfil() {

  const { user, rol } = useContext(AuthContext);

  return (
    <div>

      <h2>Perfil</h2>

      <p>
        <strong>Usuario:</strong> {user?.email}
      </p>

      <p>
        <strong>Rol:</strong>{" "}
        {rol === "admin" ? "Administrador" : "Usuario"}
      </p>

      {rol === "admin" && (
        <>
          <br />

          <Link to="/admin">
            <button>Panel de Administración</button>
          </Link>
        </>
      )}

    </div>
  );
}

export default Perfil;