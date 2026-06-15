const TYPES = ['book', 'food', 'gadget', 'other'];

export default function ProductFilter({ value, onChange }) {
  return (
    <div className="filter-bar" id="product-filter">
      <button
        id="filter-all"
        className={`filter-btn ${value === '' ? 'active' : ''}`}
        onClick={() => onChange('')}
      >
        All
      </button>
      {TYPES.map(t => (
        <button
          key={t}
          id={`filter-${t}`}
          className={`filter-btn ${value === t ? 'active' : ''}`}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
