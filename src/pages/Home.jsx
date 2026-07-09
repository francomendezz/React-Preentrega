function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px 20px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>
        Bienvenido a mi tienda 🛒
      </h1>

      <p
        style={{
          fontSize: "18px",
          maxWidth: "700px",
          margin: "0 auto 40px",
          lineHeight: "1.6",
        }}
      >
        Encontrá los mejores productos al mejor precio.
        Explorá nuestro catálogo, agregá tus productos favoritos al carrito
        y disfrutá de una experiencia de compra simple y rápida.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >
        <div className="producto-card">
          <h3>🖥️ Tecnología</h3>
          <p>Periféricos y accesorios para tu PC.</p>
        </div>

        <div className="producto-card">
          <h3>🚚 Envíos</h3>
          <p>Comprá desde tu casa y recibí tu pedido rápidamente.</p>
        </div>

        <div className="producto-card">
          <h3>💳 Pagos</h3>
          <p>Distintos medios de pago para tu comodidad.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;