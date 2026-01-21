import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';

interface CatalogProps {
  onProductClick: (product: Product) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onProductClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'newest'>('newest');

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricing[0].price - b.pricing[0].price; // Compare Grade A
      if (sortBy === 'price-desc') return b.pricing[0].price - a.pricing[0].price;
      return 0; // Default order
    });
  }, [searchTerm, selectedBrand, sortBy]);

  const brands = ['All', ...Array.from(new Set(MOCK_PRODUCTS.map(p => p.brand)))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live Inventory</h1>
          <p className="text-slate-500 mt-1">Real-time stock levels for Grade A, B, and C devices.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-blue-500" size={18} />
            <input
              type="text"
              placeholder="Search models..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full sm:w-64"
            />
          </div>
          
          <div className="flex gap-2">
            <select 
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-700"
            >
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            
            <div className="relative">
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-700 appearance-none pr-8"
                >
                    <option value="newest">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
                <ArrowUpDown className="absolute right-3 top-2.5 text-slate-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            onClick={() => onProductClick(product)}
            className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer flex flex-col h-full"
          >
            <div className="relative h-64 bg-slate-50 p-6 flex items-center justify-center">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-600 shadow-sm">
                {product.specs.storage}
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="text-xs text-blue-600 font-semibold mb-1 uppercase tracking-wider">{product.brand}</div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{product.name}</h3>
              
              <div className="mt-auto space-y-2">
                <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Grade A</span>
                  <span className="font-bold text-slate-900">${product.pricing.find(t => t.grade === 'A')?.price}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Grade B</span>
                  <span className="font-bold text-slate-900">${product.pricing.find(t => t.grade === 'B')?.price}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Grade C</span>
                  <span className="font-bold text-slate-900">${product.pricing.find(t => t.grade === 'C')?.price}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                 <span className="text-blue-600 text-sm font-medium group-hover:underline">View Availability & Add</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
          <div className="text-center py-20">
              <div className="inline-flex bg-slate-100 p-4 rounded-full mb-4">
                  <Filter className="text-slate-400" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No models found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
          </div>
      )}
    </div>
  );
};

export default Catalog;