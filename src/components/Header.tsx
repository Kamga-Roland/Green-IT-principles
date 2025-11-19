import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">🌱</span>
            <div>
              <h1 className="text-3xl font-bold">Green IT Principles</h1>
              <p className="text-green-100 text-sm">Sustainable Technology for a Better Tomorrow</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <div className="text-center">
              <p className="text-2xl font-bold">♻️</p>
              <p className="text-xs text-green-100">Optimize</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">🌍</p>
              <p className="text-xs text-green-100">Sustain</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">⚡</p>
              <p className="text-xs text-green-100">Efficient</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
