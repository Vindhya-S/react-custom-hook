import React from 'react';
import useFetch from './useFetch';
import './Products.css';

const Products = () => {
  const { data, loading, error } = useFetch(
    'https://api.escuelajs.co/api/v1/products'
  );

  if (loading) return <p style={{ color: 'white' }}>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div className="products-container">
      <h1>Photos</h1>

      <div className="products-grid">
        {data.slice(0, 12).map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.images[0]} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
