import React, { useEffect, useState } from "react";
import "./App.css";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Unknown error fetching products";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filtered = products.filter((p) => {
    const matchCategory = category ? p.category === category : true;
    const term = search.toLowerCase();
    const matchSearch = term
      ? p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      : true;
    return matchCategory && matchSearch;
  });

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-logo-circle" />
          <div>
            <h1 className="app-title">Advanced React E-Commerce ✅</h1>
            <p className="app-subtitle">
              Vite • React • TypeScript • FakeStoreAPI
            </p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <section className="controls">
          <input
            className="input"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </section>

        {loading && <p className="status-text">Loading products…</p>}
        {error && (
          <p className="status-text error">
            Failed to load products: {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <h2 className="section-title">
              Product Catalog ({filtered.length})
            </h2>
            <div className="product-grid">
              {filtered.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-image-wrapper">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-image"
                    />
                  </div>
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-description">
                    {product.description.slice(0, 100)}…
                  </p>
                  <div className="product-footer">
                    <span className="product-price">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      className="btn-primary"
                      type="button"
                      onClick={() =>
                        alert(`(Demo) Add to cart: ${product.title}`)
                      }
                    >
                      Add to cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="app-footer">
        Advanced React E-Commerce • Clean build • No Redux/React Query yet
      </footer>
    </div>
  );
}

export default App;

