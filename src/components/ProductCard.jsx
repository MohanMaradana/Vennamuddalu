import React from 'react';

const ProductCard = ({ item }) => {
  return (
    <div className="card">
      <img src={item.image} alt={item.name} />

      <div className="card-content">
        <h3>{item.name}</h3>
        <p>{item.desc}</p>

        <div className="price-section">
          <span>{item.price}</span>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;