import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function PrivateRoute({ children, adminOnly = false }) {

  const { user, rol } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && rol !== "admin") {
    return <Navigate to="/perfil" />;
  }

  return children;
}

export default PrivateRoute;