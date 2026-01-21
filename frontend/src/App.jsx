import React, { useState, useEffect } from 'react';
import ProductGrid from './components/ProductGrid';
import StockUpdateModal from './components/StockUpdateModal';
import AddProductForm from './components/AddProductForm';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingIds, setUpdatingIds] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedProductForUpdate, setSelectedProductForUpdate] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    // Initial value from local storage or default to false
    return localStorage.getItem('darkMode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode); // Save whenever it changes
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (id, newQuantity) => {
    setUpdatingIds(prev => [...prev, id]);

    try {
      const response = await fetch(`${API_BASE_URL}/update-stock`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, newQuantity }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to update stock');
      }

      const result = await response.json();

      // Update local state with the returned updated product
      setProducts(prevProducts =>
        prevProducts.map(p => p.id === id ? result.product : p)
      );

    } catch (err) {
      console.error(err);
      alert(`Error updating stock: ${err.message}`);
    } finally {
      setUpdatingIds(prev => prev.filter(pid => pid !== id));
    }
  };

  const addProduct = async (newProduct) => {
    try {
      const response = await fetch(`${API_BASE_URL}/add-product`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to add product');
      }

      const result = await response.json();
      setProducts(prev => [...prev, result.product]);
      setShowAddForm(false);
    } catch (err) {
      alert(`Error adding product: ${err.message}`);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      alert(`Error deleting product: ${err.message}`);
    }
  };

  const handleBulkStockUpdate = (id, newTotalStock) => {
    updateStock(id, newTotalStock);
    setSelectedProductForUpdate(null);
  };

  return (
    <div className="container">
      <div className="header-actions">
        <h1>Smart Inventory Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-theme-toggle" onClick={() => setDarkMode(!darkMode)} title={darkMode ? "Toggle Light Mode" : "Toggle Dark Mode"}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="btn-fab" onClick={() => setShowAddForm(true)} title="Add new item">+</button>
        </div>
      </div>

      {showAddForm && (
        <AddProductForm
          onAddProduct={addProduct}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {selectedProductForUpdate && (
        <StockUpdateModal
          product={selectedProductForUpdate}
          onConfirm={handleBulkStockUpdate}
          onCancel={() => setSelectedProductForUpdate(null)}
        />
      )}

      {loading && <div className="loading">Loading products...</div>}

      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && (
        <ProductGrid
          products={products}
          onUpdateStock={updateStock}
          onDeleteProduct={deleteProduct}
          updatingIds={updatingIds}
          onBulkUpdateClick={setSelectedProductForUpdate}
        />
      )}
    </div>
  );
}

export default App;
