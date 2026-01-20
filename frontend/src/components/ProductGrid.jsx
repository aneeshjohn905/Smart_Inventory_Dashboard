import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onUpdateStock, updatingIds, onDeleteProduct }) => {
    if (!products || products.length === 0) {
        return <div className="no-products">No products available.</div>;
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onUpdateStock={onUpdateStock}
                    onDelete={() => onDeleteProduct(product.id)}
                    isUpdating={updatingIds.includes(product.id)}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
