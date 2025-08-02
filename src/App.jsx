
import React, { useState } from 'react';
import './App.css';
import Header from './Componance/Header';
import Footer from './Componance/Footer';
import ProductList from './Componance/ProductList';
import CategoryFilter from './Componance/CategoryFilter';
import ProductData from './Componance/data/ProductData.json';


function App() {

  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />

      <main className="max-w-6xl mx-auto p-5">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        <ProductList
          products={ProductData}
          selectedCategory={selectedCategory}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
