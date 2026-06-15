export default function ProductList({ products, loading, error }) {
  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p className="state-text">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container">
        <p className="state-text error-text">Error: {error}</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="state-container empty-state">
        <p className="state-text">No products found for this filter.</p>
        <p className="state-subtext">Add a new product or adjust your selection.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="product-table" id="product-list">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Type</th>
            <th className="text-right">Inventory</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="col-id">#{p.id}</td>
              <td className="col-name">{p.name}</td>
              <td className="col-type">
                <span className="type-tag">{p.type}</span>
              </td>
              <td className="col-inventory text-right">{p.inventory}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
