import React, { useState } from 'react';
import { X, Check, Shield, Battery, Smartphone, DollarSign } from 'lucide-react';
import { Product, Grade, CartItem } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  // State for quantities of each grade
  const [quantities, setQuantities] = useState<{ [key in Grade]?: number }>({});
  // State for offered prices of each grade
  const [offerPrices, setOfferPrices] = useState<{ [key in Grade]?: number }>({});
  const [addedAnimation, setAddedAnimation] = useState<string | null>(null);

  if (!product) return null;

  const handleQuantityChange = (grade: Grade, value: string) => {
    const num = parseInt(value);
    setQuantities(prev => ({
      ...prev,
      [grade]: isNaN(num) || num < 0 ? 0 : num
    }));
  };

  const handlePriceChange = (grade: Grade, value: string) => {
    const num = parseFloat(value);
    setOfferPrices(prev => ({
      ...prev,
      [grade]: isNaN(num) || num < 0 ? undefined : num
    }));
  };

  const handleAdd = (grade: Grade, listPrice: number) => {
    const qty = quantities[grade] || 0;
    const requestedPrice = offerPrices[grade] !== undefined ? offerPrices[grade]! : listPrice;
    
    if (qty > 0) {
      onAddToCart({
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        grade,
        quantity: qty,
        unitPrice: listPrice,
        requestedPrice: requestedPrice
      });
      
      // Reset qty and show animation
      setQuantities(prev => ({ ...prev, [grade]: 0 }));
      setOfferPrices(prev => ({ ...prev, [grade]: undefined }));
      setAddedAnimation(grade);
      setTimeout(() => setAddedAnimation(null), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-sm transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-2/5 bg-slate-100 p-8 flex items-center justify-center">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="max-h-64 md:max-h-96 object-contain mix-blend-multiply drop-shadow-xl"
          />
        </div>

        {/* Details Section */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <div className="p-6 md:p-8 flex-1 overflow-y-auto">
            <div className="mb-6">
              <span className="text-blue-600 font-semibold text-sm tracking-wide uppercase">{product.brand}</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">{product.name}</h2>
              
              <div className="flex gap-4 mt-4 text-slate-600 text-sm">
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Smartphone size={16} />
                  {product.specs.screen}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Battery size={16} />
                  {product.specs.color}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Shield size={16} />
                  {product.specs.storage}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Wholesale Pricing & Availability</h3>
              
              <div className="space-y-3">
                {product.pricing.map((tier) => (
                  <div key={tier.grade} className="border border-slate-200 rounded-xl p-4 hover:border-blue-300 transition-colors bg-white">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-lg font-bold px-2 py-0.5 rounded ${
                            tier.grade === 'A' ? 'bg-green-100 text-green-800' :
                            tier.grade === 'B' ? 'bg-blue-100 text-blue-800' :
                            'bg-orange-100 text-orange-800'
                          }`}>Grade {tier.grade}</span>
                          <span className="text-slate-900 font-bold text-xl">${tier.price}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{tier.description}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-semibold ${tier.stock > 20 ? 'text-green-600' : 'text-orange-600'}`}>
                          {tier.stock > 0 ? `${tier.stock} units available` : 'Out of Stock'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-end gap-3 mt-4">
                      {/* Target Price Input */}
                      <div className="w-1/3">
                        <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Your Offer</label>
                        <div className="relative">
                          <DollarSign size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
                          <input
                            type="number"
                            min="0"
                            placeholder={`${tier.price}`}
                            value={offerPrices[tier.grade] !== undefined ? offerPrices[tier.grade] : ''}
                            onChange={(e) => handlePriceChange(tier.grade, e.target.value)}
                            className="w-full border border-slate-300 rounded-lg pl-8 pr-2 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 font-medium placeholder:text-slate-300"
                          />
                        </div>
                      </div>

                      {/* Quantity Input */}
                      <div className="flex-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Quantity</label>
                        <input
                          type="number"
                          min="0"
                          max={tier.stock}
                          placeholder="0"
                          value={quantities[tier.grade] || ''}
                          onChange={(e) => handleQuantityChange(tier.grade, e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      
                      <button
                        onClick={() => handleAdd(tier.grade, tier.price)}
                        disabled={tier.stock === 0 || !quantities[tier.grade]}
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-2 h-[38px] ${
                          addedAnimation === tier.grade
                            ? 'bg-green-600 text-white'
                            : 'bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400'
                        }`}
                      >
                        {addedAnimation === tier.grade ? (
                          <>
                            <Check size={16} />
                            Added
                          </>
                        ) : (
                          'Add'
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-slate-50 p-6 border-t border-slate-100 text-center text-xs text-slate-500">
            * Final pricing may vary based on total volume. Add your target price for the quote.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;