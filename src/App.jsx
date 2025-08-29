import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";

function Home({ products, addToCart }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "20px",
        padding: "20px",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "12px",
            background: "#fff",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "15px" }}>
            <img
              src={p.image}
              alt={p.title}
              style={{
                height: "150px",
                objectFit: "contain",
              }}
            />
          </div>

          <h3
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "6px",
              minHeight: "40px",
              overflow: "hidden",
            }}
          >
            {p.title}
          </h3>
          <p style={{ color: "#007bff", marginBottom: "6px" }}>
            {p.category}
          </p>

          <p
            style={{
              fontSize: "13px",
              color: "#555",
              minHeight: "36px",
              marginBottom: "10px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {p.description}
          </p>

          <p style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "12px" }}>
            ${p.price.toFixed(2)}{" "}
            <span
              style={{
                fontSize: "12px",
                color: "red",
                background: "#ffe5e5",
                padding: "2px 6px",
                borderRadius: "6px",
                marginLeft: "5px",
              }}
            >
              -{(Math.random() * 20 + 5).toFixed(2)}%
            </span>
          </p>

          <div style={{ marginTop: "auto" }}>
            <button
              onClick={() => addToCart(p.id)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
            <Link to={`/product/${p.id}`} style={{ textDecoration: "none" }}>
              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                View Details
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}


function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2 style={{ padding: 20 }}>Product not found...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} style={{ height: 200, objectFit: "contain" }} />
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => addToCart(product.id)}>Add to Cart</button>
      <br />
      <Link to="/"><button style={{ marginTop: 10 }}>⬅ Back</button></Link>
    </div>
  );
}

function CartDrawer({ cart, setCart, toggleCart }) {
  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 300,
        height: "100%",
        background: "white",
        borderLeft: "2px solid #ccc",
        padding: 20,
        overflowY: "auto",
      }}
    >
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} style={{ marginBottom: 10 }}>
          {item.title} x{item.qty} - ${item.price * item.qty}
          <br />
          <button onClick={() => changeQty(item.id, -1)}>-</button>
          <button onClick={() => changeQty(item.id, 1)}>+</button>
        </div>
      ))}
      <p><strong>Total: ${total.toFixed(2)}</strong></p>
      <button
        onClick={() => {
          alert("Checkout successful! (demo only)");
          setCart([]);
          toggleCart();
        }}
      >
        Checkout
      </button>
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (id) => {
    const item = cart.find((i) => i.id === id);
    if (item) {
      setCart(cart.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      const product = products.find((p) => p.id === id);
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const toggleCart = () => setCartOpen(!cartOpen);

  return (
    <Router>
      <header
        style={{
          padding: 10,
          background: "#333",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1 style={{ display: "inline", marginRight: 20 }}>Mini E-Commerce</h1>
          <Link to="/" style={{ color: "white", marginRight: 10 }}>Home</Link>
        </div>
        <button onClick={toggleCart}>
          Cart ({cart.reduce((sum, i) => sum + i.qty, 0)})
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
        <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
      </Routes>

      {cartOpen && <CartDrawer cart={cart} setCart={setCart} toggleCart={toggleCart} />}
    </Router>
  );
}
