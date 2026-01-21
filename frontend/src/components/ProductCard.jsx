import React from 'react';

const ProductCard = ({ product, onUpdateStock, isUpdating, onDelete, onBulkUpdateClick }) => {
    const { id, name, price, stock, lowStockThreshold } = product;

    const isOutOfStock = stock === 0;
    const isLowStock = stock <= lowStockThreshold && !isOutOfStock;

    const handleIncrement = () => {
        onUpdateStock(id, stock + 1);
    };

    const handleDecrement = () => {
        if (stock > 0) {
            onUpdateStock(id, stock - 1);
        }
    };

    let cardClass = 'product-card';
    if (isOutOfStock) cardClass += ' low-stock'; // Keep red for out of stock
    else if (isLowStock) cardClass += ' warning'; // Yellow for low stock

    return (
        <div className={cardClass}>
            <button className="btn-delete" onClick={onDelete} title="Delete Product">×</button>
            {isOutOfStock && <span className="badge-critical">Out of Stock</span>}
            {isLowStock && <span className="badge-warning">Low Stock</span>}

            <div className="product-info">
                <h3>{name}</h3>
                <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>ID: {id}</p>
                <p className="price">₹{price.toFixed(2)}</p>
                <p className="stock">
                    Stock: <button
                        className={`stock-btn ${isOutOfStock ? 'text-danger' : ''}`}
                        onClick={() => onBulkUpdateClick(product)}
                        title="Click to add bulk stock"
                    >
                        {stock}
                    </button>
                </p>
            </div>

            <div className="stock-controls">
                <button
                    className="btn-control minus"
                    onClick={handleDecrement}
                    disabled={stock <= 0 || isUpdating}
                    aria-label="Decrease stock"
                >
                    -
                </button>
                <button
                    className="btn-control plus"
                    onClick={handleIncrement}
                    disabled={isUpdating}
                    aria-label="Increase stock"
                >
                    +
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
