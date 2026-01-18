import "./App.css";
import { PIZZAS } from "./data/pizzas";

function App() {
  const categories = Array.from(new Set(PIZZAS.map((p) => p.category)));

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <header style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0 }}>Monster Pizza Co.</h1>
        <p style={{ marginTop: 8 }}>
          Browse our menu (Sprint 1: menu display).
        </p>
      </header>

      {categories.map((cat) => (
        <section key={cat} style={{ marginBottom: 28 }}>
          <h2 style={{ marginBottom: 12 }}>{cat}</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {PIZZAS.filter((p) => p.category === cat).map((pizza) => (
              <article
                key={pizza.id}
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: 12,
                  overflow: "hidden",
                  background: "white",
                }}
              >
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  style={{ width: "100%", height: 160, objectFit: "cover" }}
                  loading="lazy"
                />

                <div style={{ padding: 14 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 10,
                      alignItems: "baseline",
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: 18 }}>{pizza.name}</h3>
                    <strong>${pizza.basePrice.toFixed(2)}</strong>
                  </div>

                  <p style={{ marginTop: 8, marginBottom: 12, opacity: 0.85 }}>
                    {pizza.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => alert(`Added: ${pizza.name} (placeholder)`)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: "1px solid #ddd",
                      background: "#f7f7f7",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Add to Cart (Sprint 2+)
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default App;
