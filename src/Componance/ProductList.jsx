import React from 'react';
import ProductCard from './ProductCard';


function ProductList({ products, selectedCategory }) {
    let filteredProducts = products;
  
  if (selectedCategory !== 'all') {
    filteredProducts = products.filter(product => product.category === selectedCategory);
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-5 text-gray-800">
        Products ({filteredProducts.length})
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
