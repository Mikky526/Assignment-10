import React from 'react';

function ProductCard({ product }) {
  
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-2 bg-white shadow-md hover:shadow-lg transition-shadow h-96 flex flex-col">
      
      <img 
        src={product.image} 
        alt={product.title}
        className="w-full h-48 object-contain mb-3"
      />
      
     
      <h3 className="text-base font-bold mb-3 text-gray-800 line-clamp-2">
        {product.title}
      </h3>
      
      
      <p className="text-lg font-bold text-blue-600 mb-3">
        Rs. {product.price}
      </p>
      
      
      <p className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full inline-block mb-3">
        {product.category}
      </p>
      
     
      <p className="text-sm text-gray-500 mb-3 flex-grow">
        ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>
      
      <button className="bg-blue-600 hover:bg-blue-700 text-white border-none px-4 py-2 rounded cursor-pointer text-sm w-full transition-colors mt-auto">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
