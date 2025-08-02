import React from 'react';

function Header() {
  return (
    <header className="bg-white p-5 text-center border-b border-gray-200 shadow-sm">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        🛒 My Product Store
      </h1>
      <p className="text-gray-600 text-base">
        Find the best products here!
      </p>
    </header>
  );
}

export default Header;
