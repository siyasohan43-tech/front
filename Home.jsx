import React, { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }
    loadProducts();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Product Dashboard</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              background: "#fafafa",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "contain",
                marginBottom: "10px",
              }}
            />
            <h4 style={{ fontSize: "16px", marginBottom: "5px" }}>
              {p.title}
            </h4>
            <p style={{ fontWeight: "bold" }}>₹ {p.price}</p>
            <p style={{ color: "gray", fontSize: "14px" }}>{p.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
