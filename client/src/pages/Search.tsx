import React from 'react';

const Search = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Search</h1>
          <p className="card-description">Find real estate professionals</p>
        </div>
        <div className="card-content">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Search functionality</h3>
            <p className="text-gray-500 mb-4">
              Search for realtors and mortgage loan originators by location, specialties, and more.
            </p>
            <button className="btn-primary">
              Start Searching
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
