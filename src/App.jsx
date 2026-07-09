import Layout from "./components/layout/Layout";

import Home from "./pages/Home";
import Productos from "./pages/Productos";
import DetalleProducto from "./pages/DetalleProducto";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Perfil from "./pages/Perfil";
import Admin from "./pages/AdminProductos";
import AdminCupones from "./pages/AdminCupones";

import PrivateRoute from "./components/PrivateRoute";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Layout>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/productos" element={<Productos />} />

        <Route path="/producto/:id" element={<DetalleProducto />} />

        <Route path="/carrito" element={<Carrito />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/perfil"
          element={
            <PrivateRoute>
              <Perfil />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute adminOnly={true}>
              <Admin />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/admin/cupones"
          element={
            <PrivateRoute adminOnly={true}>
              <AdminCupones />
            </PrivateRoute>
          }
        />
        
      </Routes>

    </Layout>
  );
}

export default App;