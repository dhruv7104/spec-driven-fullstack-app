import { useState, useEffect, useCallback } from 'react';
import ProductList from './components/ProductList';
import ProductFilter from './components/ProductFilter';
import CreateProductForm from './components/CreateProductForm';
import { getProducts } from './api';
import './App.css';

const API_MODE = import.meta.env.VITE_API_BASE_URL
  ? `Real backend (${import.meta.env.VITE_API_BASE_URL})`
  : 'Specmatic Mock (port 9001)';

export default function App() {
  const [filter, setFilter] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts(filter || undefined);
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-name">Product Directory</span>
          </div>
          <div className="api-badge" id="api-mode-badge" title="Current API target">
            <span className="api-dot" />
            {API_MODE}
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* ── Filter ── */}
        <section className="section" aria-label="Filter products">
          <h1 className="section-title">Product Catalogue</h1>
          <ProductFilter value={filter} onChange={v => setFilter(v)} />
        </section>

        {/* ── List ── */}
        <section className="section" aria-label="Product list">
          <ProductList products={products} loading={loading} error={error} />
        </section>

        {/* ── Create ── */}
        <section className="section" aria-label="Create product">
          <CreateProductForm onCreated={fetchProducts} />
        </section>
      </main>

      <footer className="app-footer">
        <p>Driven by <strong>products_api.yaml</strong> · Verified by <strong>Specmatic</strong></p>
      </footer>
    </div>
  );
}
