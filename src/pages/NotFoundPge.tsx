import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="app-main">
      <div className="product-card">
        <h1>404 - Not Found</h1>
        <p className="product-description">
          The page you are looking for does not exist.
        </p>
        <Link to="/" style={{ fontSize: "0.85rem" }}>
          ← Back to home
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
