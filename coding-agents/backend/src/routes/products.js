const express = require('express');
const router = express.Router();

// ---------------------------------------------------------------------------
// In-memory store
// ---------------------------------------------------------------------------
let products = [];
let nextId = 1;

// Valid product types as defined in products_api.yaml (ProductType enum)
const VALID_TYPES = ['book', 'food', 'gadget', 'other'];

// ---------------------------------------------------------------------------
// GET /products?type={type}
// Returns all products, optionally filtered by type.
// 400 if an invalid type is supplied.
// ---------------------------------------------------------------------------
router.get('/', (req, res) => {
  const { type } = req.query;

  if (type !== undefined && !VALID_TYPES.includes(type)) {
    return res.status(400).json({
      timestamp: new Date().toISOString(),
      status: 400,
      error: `Invalid product type '${type}'. Allowed values: ${VALID_TYPES.join(', ')}`,
      path: '/products'
    });
  }

  const result = type ? products.filter(p => p.type === type) : products;
  res.status(200).json(result);
});

// ---------------------------------------------------------------------------
// POST /products
// Creates a new product. Validates all required fields and constraints.
// Returns { id } on success with 201.
// ---------------------------------------------------------------------------
router.post('/', (req, res) => {
  const { name, type, inventory } = req.body || {};

  // Required field validation
  if (name === undefined || type === undefined || inventory === undefined) {
    return res.status(400).json({
      timestamp: new Date().toISOString(),
      status: 400,
      error: 'Missing required fields: name, type, inventory',
      path: '/products'
    });
  }

  // Type validation (ProductType enum)
  if (!VALID_TYPES.includes(type)) {
    return res.status(400).json({
      timestamp: new Date().toISOString(),
      status: 400,
      error: `Invalid product type '${type}'. Allowed values: ${VALID_TYPES.join(', ')}`,
      path: '/products'
    });
  }

  // Inventory range validation (minimum: 1, maximum: 9999 per spec)
  if (typeof inventory !== 'number' || !Number.isInteger(inventory) || inventory < 1 || inventory > 9999) {
    return res.status(400).json({
      timestamp: new Date().toISOString(),
      status: 400,
      error: 'inventory must be an integer between 1 and 9999',
      path: '/products'
    });
  }

  const product = { id: nextId++, name, type, inventory };
  products.push(product);

  res.status(201).json({ id: product.id });
});

module.exports = router;
