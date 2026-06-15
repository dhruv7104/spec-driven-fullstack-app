import { useState } from 'react';
import { createProduct } from '../api';

const TYPES = ['book', 'food', 'gadget', 'other'];

export default function CreateProductForm({ onCreated }) {
  const [form, setForm] = useState({ name: '', type: 'gadget', inventory: '' });
  const [status, setStatus] = useState(null); // null | 'loading' | { id } | { error }
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.inventory || isNaN(Number(form.inventory))) {
      e.inventory = 'Inventory must be a number.';
    } else {
      const n = Number(form.inventory);
      if (!Number.isInteger(n) || n < 1 || n > 9999)
        e.inventory = 'Inventory must be an integer between 1 and 9999.';
    }
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    try {
      const result = await createProduct({
        name: form.name.trim(),
        type: form.type,
        inventory: Number(form.inventory),
      });
      setStatus({ id: result.id });
      setForm({ name: '', type: 'gadget', inventory: '' });
      if (onCreated) onCreated();
    } catch (err) {
      setStatus({ error: err.message });
    }
  }

  return (
    <div className="card create-card">
      <h2 className="card-title">Add Product</h2>
      <form onSubmit={handleSubmit} noValidate id="create-product-form">
        <div className="field">
          <label htmlFor="product-name">Name</label>
          <input
            id="product-name"
            type="text"
            placeholder="e.g. XYZ Phone"
            value={form.name}
            onChange={ev => setForm(f => ({ ...f, name: ev.target.value }))}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="product-type">Type</label>
          <select
            id="product-type"
            value={form.type}
            onChange={ev => setForm(f => ({ ...f, type: ev.target.value }))}
          >
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="field">
          <label htmlFor="product-inventory">Inventory</label>
          <input
            id="product-inventory"
            type="number"
            min="1"
            max="9999"
            placeholder="1 – 9999"
            value={form.inventory}
            onChange={ev => setForm(f => ({ ...f, inventory: ev.target.value }))}
          />
          {errors.inventory && <span className="field-error">{errors.inventory}</span>}
        </div>

        <button id="submit-product" type="submit" className="btn-primary" disabled={status === 'loading'}>
          {status === 'loading' ? 'Creating…' : 'Create Product'}
        </button>
      </form>

      {status && status.id !== undefined && (
        <div className="toast toast-success">✓ Product created with ID {status.id}</div>
      )}
      {status && status.error && (
        <div className="toast toast-error">✗ {status.error}</div>
      )}
    </div>
  );
}
