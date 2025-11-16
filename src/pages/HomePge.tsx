import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import type { Product } from "../store/cartSlice";
import { useCart } from "../hooks/useCart";

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { add } = useCart();

  const { data, isLoading, isError, error } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts
  });

  const categories = useMemo(() => {
    if (!data) return [];
    return Array.from(new Set(data.map((p) => p.category)));
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const term = search.toLowerCase();
    return data.filter((p) => {
      const matchCategory = category ? p.category === category : true;
      const matchSearch = term
        ? p.title.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
        : true;
      return matchCategory && matchSearch;
    });
  }, [data, search, category]);

  return (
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
            <option value={c} key={c}>
              {c}
            </option>
          ))}
        </select>
      </section>

      {isLoading && <p className="status-text">Loading products…</p>}
      {isError && (
        <p className="status-text error">
          Failed to load products: {(error as Error).message}
        </p>
      )}

      {!isLoading && !isError && (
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
                    onClick={() => add(product)}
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
  );
}

export default HomePage;
