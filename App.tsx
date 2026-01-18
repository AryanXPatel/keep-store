import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Grid } from './components/Grid';
import { ProductPage } from './components/ProductPage';
import { Cart } from './components/Cart';
import { Menu } from './components/Menu';
import { Catalog } from './components/Catalog';
import { Search } from './components/Search';
import { Auth } from './components/Auth';
import { Home } from './components/Home';
import { FAQ } from './components/FAQ';
import { Shipping, Terms, Privacy } from './components/SupportPages';
import { Footer } from './components/Footer'; // Import Footer for pages that need it independently if necessary
import { Toast } from './components/Toast';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/products';

type ViewState = 'home' | 'product' | 'catalog' | 'faq' | 'shipping' | 'terms' | 'privacy';

const App: React.FC = () => {
  // Navigation State
  const [view, setView] = useState<ViewState>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({ visible: false, message: '' });
  
  // Cart Data State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const handleNavigate = (page: string) => {
    // Simple mapping string to view state
    switch(page) {
        case 'home': setView('home'); break;
        case 'catalog': setView('catalog'); break;
        case 'faq': setView('faq'); break;
        case 'shipping': setView('shipping'); break;
        case 'terms': setView('terms'); break;
        case 'privacy': setView('privacy'); break;
        default: setView('home');
    }
    window.scrollTo(0, 0);
  };

  const showToast = (message: string) => {
    setToast({ visible: true, message });
  };

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch(view) {
      case 'home':
        return (
          <Home 
            products={PRODUCTS} 
            onProductClick={handleProductClick} 
            onNavigateCatalog={() => handleNavigate('catalog')}
            onNavigate={handleNavigate}
          />
        );
      case 'catalog':
        return <Catalog onProductClick={handleProductClick} />;
      case 'product':
        return (
          <ProductPage 
            product={selectedProduct} 
            onAddToCart={handleAddToCart}
            onProductClick={handleProductClick}
          />
        );
      case 'faq':
        return (
            <>
                <FAQ />
                <Footer onNavigate={handleNavigate} />
            </>
        );
      case 'shipping':
        return (
            <>
                <Shipping />
                <Footer onNavigate={handleNavigate} />
            </>
        );
      case 'terms':
        return (
            <>
                <Terms />
                <Footer onNavigate={handleNavigate} />
            </>
        );
      case 'privacy':
        return (
            <>
                <Privacy />
                <Footer onNavigate={handleNavigate} />
            </>
        );
      default:
        return <Grid products={PRODUCTS} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col relative">
      <AnnouncementBar />
      <Header 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onGoHome={handleGoHome}
      />
      
      {renderContent()}

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={(newView) => {
            if (newView === 'home' || newView === 'catalog') {
                handleNavigate(newView);
            }
        }}
      />

      <Search 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onProductClick={handleProductClick}
      />

      <Auth 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <Toast 
        isVisible={toast.visible} 
        message={toast.message} 
        onClose={() => setToast(prev => ({ ...prev, visible: false }))} 
      />
    </div>
  );
};

export default App;