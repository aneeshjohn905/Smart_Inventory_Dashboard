const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'products.json');

app.use(cors());
app.use(express.json());

// Initial default data
const defaultProducts = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, stock: 15, lowStockThreshold: 5 },
  { id: 2, name: 'Smart Watch', price: 149.50, stock: 3, lowStockThreshold: 5 },
  { id: 3, name: 'Mechanical Keyboard', price: 120.00, stock: 8, lowStockThreshold: 10 },
  { id: 4, name: 'Gaming Mouse', price: 59.99, stock: 0, lowStockThreshold: 5 },
  { id: 5, name: 'Laptop Stand', price: 25.00, stock: 20, lowStockThreshold: 5 },
  { id: 6, name: 'USB-C Cable', price: 12.99, stock: 50, lowStockThreshold: 10 },
  { id: 7, name: 'External SSD 1TB', price: 89.99, stock: 4, lowStockThreshold: 5 },
];

// Helper to load products
const loadProducts = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } else {
      // Create file with defaults if it doesn't exist
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultProducts, null, 2));
      return defaultProducts;
    }
  } catch (err) {
    console.error('Error reading data file:', err);
    return [];
  }
};

// Helper to save products
const saveProducts = (products) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
  } catch (err) {
    console.error('Error writing data file:', err);
  }
};

// Load data into memory
let products = loadProducts();

// GET /products
app.get('/products', (req, res) => {
  console.log('GET /products hit');
  res.json(products);
});

// POST /update-stock
app.post('/update-stock', (req, res) => {
  console.log('POST /update-stock hit', req.body);
  const { id, newQuantity } = req.body;

  if (newQuantity < 0) {
    return res.status(400).json({ error: 'Stock quantity cannot be negative.' });
  }

  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  products[productIndex].stock = newQuantity;
  saveProducts(products); // PERSIST CHANGE
  res.json({ message: 'Stock updated', product: products[productIndex] });
});

// POST /add-product
app.post('/add-product', (req, res) => {
  console.log('POST /add-product hit', req.body);
  const { name, id, stock, price, lowStockThreshold } = req.body;

  if (!name || id === undefined || stock === undefined || price === undefined) {
    return res.status(400).json({ error: 'Missing required fields (name, id, stock, price).' });
  }

  const numericId = parseInt(id);
  const numericStock = parseInt(stock);
  const numericPrice = parseFloat(price);

  if (isNaN(numericId) || isNaN(numericStock) || isNaN(numericPrice)) {
    return res.status(400).json({ error: 'ID, Stock, and Price must be valid numbers.' });
  }

  if (products.some(p => p.id === numericId)) {
    return res.status(400).json({ error: 'Product ID already exists.' });
  }

  if (numericStock < 0 || numericPrice < 0) {
    return res.status(400).json({ error: 'Stock and price must be non-negative.' });
  }

  const newProduct = {
    id: numericId,
    name,
    price: numericPrice,
    stock: numericStock,
    lowStockThreshold: parseInt(lowStockThreshold) || 5
  };

  products.push(newProduct);
  saveProducts(products); // PERSIST CHANGE
  console.log('Product added', newProduct);
  res.status(201).json({ message: 'Product added', product: newProduct });
});

// DELETE /products/:id
app.delete('/products/:id', (req, res) => {
  console.log('DELETE /products/:id hit', req.params);
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const deletedProduct = products.splice(productIndex, 1);
  saveProducts(products); // PERSIST CHANGE
  console.log('Product deleted', deletedProduct[0]);
  res.json({ message: 'Product deleted', product: deletedProduct[0] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
