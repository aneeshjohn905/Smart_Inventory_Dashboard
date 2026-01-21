import React, { useState } from 'react';

const StockUpdateModal = ({ product, onConfirm, onCancel }) => {
    const [amountToAdd, setAmountToAdd] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const amount = parseInt(amountToAdd, 10);

        if (isNaN(amount)) {
            alert('Please enter a valid number');
            return;
        }

        if (amount < 0) {
            alert('Amount cannot be negative');
            return;
        }

        if (window.confirm(`Are you sure you want to add ${amount} to the current stock?`)) {
            onConfirm(product.id, product.stock + amount);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Stock Update</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Current Stock</label>
                        <input
                            type="text"
                            value={product.stock}
                            disabled
                            style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-secondary)', cursor: 'not-allowed' }}
                        />
                    </div>
                    <div className="form-group">
                        <label>Add New Amount</label>
                        <input
                            type="number"
                            value={amountToAdd}
                            onChange={(e) => setAmountToAdd(e.target.value)}
                            placeholder="Enter amount to add"
                            required
                            autoFocus
                            min="0"
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
                        <button type="submit" className="btn-submit">Add Stock</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StockUpdateModal;
