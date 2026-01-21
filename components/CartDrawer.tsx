import React from 'react';
import { ShoppingCart, X, Trash2, FileText, Phone, AlertCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (productId: string, grade: string) => void;
  onSubmit: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onSubmit }) => {
  // Calculate total based on user's requested prices
  const quoteTotal = items.reduce((sum, item) => sum + (item.requestedPrice * item.quantity), 0);
  const listTotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const savings = listTotal - quoteTotal;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2 text-slate-800">
            <ShoppingCart size={20} />
            <h2 className="font-bold text-lg">Your Quote List</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-3">
              <ShoppingCart size={48} className="opacity-20" />
              <p>Your list is currently empty.</p>
              <button onClick={onClose} className="text-blue-600 font-medium hover:underline">
                Browse Catalog
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}-${item.grade}`} className="flex gap-4 p-3 bg-white border border-slate-100 rounded-lg shadow-sm">
                <img src={item.productImage} alt={item.productName} className="w-16 h-16 object-cover rounded-md bg-slate-100" />
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800 text-sm">{item.productName}</h4>
                  <div className="flex items-center gap-2 mt-1 mb-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      item.grade === 'A' ? 'bg-green-100 text-green-700' :
                      item.grade === 'B' ? 'bg-blue-100 text-blue-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>Grade {item.grade}</span>
                    <span className="text-xs text-slate-500">Qty: {item.quantity}</span>
                  </div>
                  
                  <div className="flex justify-between items-end border-t border-slate-50 pt-2">
                    <div className="flex flex-col">
                      {item.requestedPrice !== item.unitPrice ? (
                        <>
                          <span className="text-xs text-slate-400 line-through">List: ${item.unitPrice.toLocaleString()}</span>
                          <div className="flex items-center gap-1">
                             <span className="text-sm font-bold text-blue-700">Offer: ${item.requestedPrice.toLocaleString()}</span>
                             <span className="text-[10px] text-blue-500 bg-blue-50 px-1 rounded">ea</span>
                          </div>
                        </>
                      ) : (
                        <span className="text-sm font-medium text-slate-900">${item.unitPrice.toLocaleString()} ea</span>
                      )}
                    </div>
                    
                    <div className="flex flex-col items-end gap-1">
                        <span className="text-sm font-bold text-slate-900">${(item.requestedPrice * item.quantity).toLocaleString()}</span>
                        <button 
                        onClick={() => onRemove(item.productId, item.grade)}
                        className="text-red-400 hover:text-red-600 p-1 -mr-1"
                        >
                        <Trash2 size={14} />
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-slate-500 text-sm">
              <span>List Total:</span>
              <span>${listTotal.toLocaleString()}</span>
            </div>
            {savings > 0 && (
                <div className="flex justify-between items-center text-green-600 text-sm">
                <span>Requested Discount:</span>
                <span>-${savings.toLocaleString()}</span>
                </div>
            )}
            <div className="flex justify-between items-center text-slate-900 pt-2 border-t border-slate-200">
              <span className="font-semibold">Proposed Total:</span>
              <span className="text-xl font-bold">${quoteTotal.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="text-xs text-slate-500 bg-blue-50 p-3 rounded border border-blue-100">
            <p className="flex items-start gap-2">
              <FileText size={14} className="mt-0.5 text-blue-500 flex-shrink-0" />
              Final invoice and pricing will be confirmed by your account manager based on this quote request.
            </p>
          </div>

          <button 
            disabled={items.length === 0}
            onClick={onSubmit}
            className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white py-3.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <Phone size={18} />
            Submit Quote Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;