import React from 'react';


function CategoryFilter({ selectedCategory, onCategoryChange }) {

  const categories = [
    'all',
    "men's clothing",
    "women's clothing", 
    'jewelery',
    'electronics'
  ];

  return (
    <div className="mb-5 p-5 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-bold mb-4 text-gray-800">
        Choose Category:
      </h3>
      
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 border-2 rounded cursor-pointer text-sm transition-colors ${
              selectedCategory === category 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:border-blue-300'
            }`}
          >
            {category === 'all' ? 'All Products' : category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
