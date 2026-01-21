import React, { useState } from 'react';
import Login from './pages/Login';
import Catalog from './pages/Catalog';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import AiAssistant from './components/AiAssistant';
import { Product, CartItem, User } from './types';
import { DEMO_USER } from './constants';
import { ShoppingCart, LogOut, Menu, UserCircle } from 'lucide-react';

// Use conditional rendering for basic auth flow
const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showConfirmToast, setShowConfirmToast] = useState(false);

  const handleLogin = () => {
    setUser(DEMO_USER);
  };

  const handleLogout = () => {
    setUser(null);
    setCartItems([]);
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.productId === newItem.productId && i.grade === newItem.grade);
      if (existing) {
        return prev.map(i => 
          (i.productId === newItem.productId && i.grade === newItem.grade)
            ? { 
                ...i, 
                quantity: i.quantity + newItem.quantity,
                // If they add more, we update the requested price to the latest entry 
                // assuming they are updating their offer for the entire lot of that grade
                requestedPrice: newItem.requestedPrice 
              }
            : i
        );
      }
      return [...prev, newItem];
    });
  };

  const handleRemoveFromCart = (id: string, grade: string) => {
    setCartItems(prev => prev.filter(i => !(i.productId === id && i.grade === grade)));
  };

  const handleRequestCallback = () => {
    setIsCartOpen(false);
    setShowConfirmToast(true);
    // Here you would integrate with a backend to create a Quote in DB
    // and trigger an alert to the sales manager
    setTimeout(() => {
        setCartItems([]);
        setShowConfirmToast(false);
    }, 4000);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Menu className="sm:hidden cursor-pointer" />
            <span className="text-xl font-bold tracking-tight">WholesaleMobile Connect</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 text-slate-300 text-sm">
                <UserCircle size={18} />
                <span>{user.companyName}</span>
            </div>
            
            <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 hover:bg-slate-800 rounded-full transition-colors"
            >
                <ShoppingCart size={22} />
                {cartItems.length > 0 && (
                    <span className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-900">
                        {cartItems.length}
                    </span>
                )}
            </button>

            <button 
                onClick={handleLogout}
                className="text-slate-400 hover:text-white transition-colors"
                title="Logout"
            >
                <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Catalog onProductClick={setSelectedProduct} />
      </main>

      {/* Components */}
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onSubmit={handleRequestCallback}
      />
      
      <AiAssistant />

      {/* Success Toast */}
      {showConfirmToast && (
        <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-6 py-4 rounded-xl shadow-2xl animate-in slide-in-from-right duration-500 flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <ShoppingCart size={20} />
          </div>
          <div>
            <h4 className="font-bold">Quote Request Sent!</h4>
            <p className="text-sm text-green-100">Our sales manager will call you shortly.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;