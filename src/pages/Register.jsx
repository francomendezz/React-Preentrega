import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Register() {

  const { register } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await register(email, password);

      alert("Usuario registrado correctamente");

      navigate("/perfil");

    } catch (error) {

      alert("Error al registrar el usuario");

      console.log(error);

    }

  };

  return (
    <div>

      <h2>Registro</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">
          Registrarse
        </button>

      </form>

    </div>
  );
}

export default Register;