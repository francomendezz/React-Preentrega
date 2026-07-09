import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

function NavBar() {

  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <ul>

        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/productos">Productos</Link>
        </li>

        <li>
          <Link to="/carrito">Carrito</Link>
        </li>

        {!user ? (
          <>
            <li>
              <Link to="/login">Login</Link>
            </li>

            <li>
              <Link to="/register">Registro</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/perfil">Perfil</Link>
            </li>
            <li>
               <Link to="/admin">Admin</Link>
            </li>
            <li>
              <button onClick={logout}>
                Cerrar sesión
              </button>
            </li>
          </>
        )}

      </ul>

      <CartWidget />

    </nav>
  );
}

export default NavBar;