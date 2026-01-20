import React from 'react';

const ProductCard = ({ product, onUpdateStock, isUpdating, onDelete }) => {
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
                <p className="price">₹{price.toFixed(2)}</p>
                <p className="stock">
                    Stock: <span className={isOutOfStock ? 'text-danger' : ''}>{stock}</span>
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
