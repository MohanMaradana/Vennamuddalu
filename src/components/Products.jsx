import React from 'react';
import ProductCard from './ProductCard';
import products from '../data/products';

const Products = () => {
  return (
    <section className="products">
      <h2>Our Best Pickles</h2>

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Products;