import Layout from "./components/layout/Layout"

import Home from "./pages/Home"
import Productos from "./pages/Productos"
import DetalleProducto from "./pages/DetalleProducto"
import Carrito from "./pages/Carrito"

import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <Layout>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/productos" element={<Productos />} />

        <Route path="/producto/:id" element={<DetalleProducto />} />

        <Route path="/carrito" element={<Carrito />} />

      </Routes>

    </Layout>
  )
}

export default App