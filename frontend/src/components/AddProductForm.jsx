import React, { useState } from 'react';

const AddProductForm = ({ onAddProduct, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        id: '',
        stock: '',
        price: '',
        lowStockThreshold: 5
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.id || !formData.stock || !formData.price) {
            alert('Please fill in all fields');
            return;
        }

        // Convert to proper types
        const productData = {
            ...formData,
            id: parseInt(formData.id),
            stock: parseInt(formData.stock),
            price: parseFloat(formData.price),
            lowStockThreshold: parseInt(formData.lowStockThreshold)
        };

        onAddProduct(productData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Add New Product</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Product ID (Unique)</label>
                        <input type="number" name="id" value={formData.id} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Stock Quantity</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required />
                    </div>
                    <div className="form-group">
                        <label>Price (₹)</label>
                        <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} min="0" required />
                    </div>
                    <div className="form-group">
                        <label>Low Stock Threshold (Optional)</label>
                        <input type="number" name="lowStockThreshold" value={formData.lowStockThreshold} onChange={handleChange} min="1" />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
                        <button type="submit" className="btn-submit">Add Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProductForm;
