import React, { useState, useMemo } from 'react';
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
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { QuickView } from './components/QuickView';
import { Wishlist } from './components/Wishlist';
import { WishlistProvider, useWishlist } from './components/WishlistContext';
import { Checkout } from './components/Checkout';
import { OrderConfirmation } from './components/OrderConfirmation';
import { LookbookPage } from './components/LookbookPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { StoreLocatorPage } from './components/StoreLocatorPage';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/products';

type ViewState =
  | 'home'
  | 'product'
  | 'catalog'
  | 'catalog-tops'
  | 'catalog-bottoms'
  | 'catalog-outerwear'
  | 'catalog-footwear'
  | 'catalog-accessories'
  | 'new-arrivals'
  | 'best-sellers'
  | 'sale'
  | 'faq'
  | 'shipping'
  | 'terms'
  | 'privacy'
  | 'lookbook'
  | 'checkout'
  | 'confirmation'
  | 'about'
  | 'contact'
  | 'stores';

// Inner App component that uses wishlist context
const AppContent: React.FC = () => {
  // Navigation State
  const [view, setView] = useState<ViewState>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [orderNumber, setOrderNumber] = useState<string>('');

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({ visible: false, message: '' });

  // QuickView State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Cart Data State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Wishlist Context
  const { wishlist, isInWishlist, toggleWishlist } = useWishlist();

  // Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const handleNavigate = (page: string) => {
    const validViews: ViewState[] = [
      'home', 'catalog', 'catalog-tops', 'catalog-bottoms', 'catalog-outerwear',
      'catalog-footwear', 'catalog-accessories', 'new-arrivals', 'best-sellers',
      'sale', 'faq', 'shipping', 'terms', 'privacy', 'lookbook', 'checkout',
      'about', 'contact', 'stores'
    ];

    if (validViews.includes(page as ViewState)) {
      setView(page as ViewState);
    } else {
      setView('home');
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

  const handleToggleWishlist = (product: Product) => {
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      showToast(`Added ${product.name} to wishlist`);
    }
  };

  // Get catalog filter based on current view
  const getCatalogFilter = (): { category?: string; isNew?: boolean; isBestSeller?: boolean; isSale?: boolean } => {
    switch (view) {
      case 'catalog-tops':
        return { category: 'Tops' };
      case 'catalog-bottoms':
        return { category: 'Bottoms' };
      case 'catalog-outerwear':
        return { category: 'Outerwear' };
      case 'catalog-footwear':
        return { category: 'Footwear' };
      case 'catalog-accessories':
        return { category: 'Accessories' };
      case 'new-arrivals':
        return { isNew: true };
      case 'best-sellers':
        return { isBestSeller: true };
      case 'sale':
        return { isSale: true };
      default:
        return {};
    }
  };

  // Get catalog title based on current view
  const getCatalogTitle = (): string => {
    switch (view) {
      case 'catalog-tops':
        return 'Tops';
      case 'catalog-bottoms':
        return 'Bottoms';
      case 'catalog-outerwear':
        return 'Outerwear';
      case 'catalog-footwear':
        return 'Footwear';
      case 'catalog-accessories':
        return 'Accessories';
      case 'new-arrivals':
        return 'New Arrivals';
      case 'best-sellers':
        return 'Best Sellers';
      case 'sale':
        return 'Sale';
      default:
        return 'All Products';
    }
  };

  const renderContent = () => {
    switch (view) {
      case 'home':
        return (
          <Home
            products={PRODUCTS}
            onProductClick={handleProductClick}
            onNavigateCatalog={() => handleNavigate('catalog')}
            onNavigate={handleNavigate}
            onQuickView={handleQuickView}
            isInWishlist={isInWishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        );
      case 'catalog':
      case 'catalog-tops':
      case 'catalog-bottoms':
      case 'catalog-outerwear':
      case 'catalog-footwear':
      case 'catalog-accessories':
      case 'new-arrivals':
      case 'best-sellers':
      case 'sale':
        return (
          <>
            <Catalog
              onProductClick={handleProductClick}
              onQuickView={handleQuickView}
              isInWishlist={isInWishlist}
              onToggleWishlist={handleToggleWishlist}
              initialFilter={getCatalogFilter()}
              title={getCatalogTitle()}
            />
            <Footer onNavigate={handleNavigate} />
          </>
        );
      case 'product':
        return (
          <>
            <ProductPage
              product={selectedProduct}
              onAddToCart={handleAddToCart}
              onProductClick={handleProductClick}
              isInWishlist={isInWishlist(selectedProduct.id)}
              onToggleWishlist={() => handleToggleWishlist(selectedProduct)}
            />
            <Footer onNavigate={handleNavigate} />
          </>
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
      case 'lookbook':
        return (
          <>
            <LookbookPage
              onProductClick={handleProductClick}
              onNavigate={handleNavigate}
            />
            <Footer onNavigate={handleNavigate} />
          </>
        );
      case 'about':
        return (
          <>
            <AboutPage onNavigate={handleNavigate} />
            <Footer onNavigate={handleNavigate} />
          </>
        );
      case 'contact':
        return (
          <>
            <ContactPage onNavigate={handleNavigate} />
            <Footer onNavigate={handleNavigate} />
          </>
        );
      case 'stores':
        return (
          <>
            <StoreLocatorPage onNavigate={handleNavigate} />
            <Footer onNavigate={handleNavigate} />
          </>
        );
      case 'checkout':
        return (
          <Checkout
            items={cartItems}
            onBack={() => setIsCartOpen(true)}
            onComplete={(orderNum) => {
              setOrderNumber(orderNum);
              setCartItems([]);
              setView('confirmation');
            }}
          />
        );
      case 'confirmation':
        return (
          <OrderConfirmation
            orderNumber={orderNumber}
            onContinueShopping={handleGoHome}
          />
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
        onOpenWishlist={() => setIsWishlistOpen(true)}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onGoHome={handleGoHome}
      />

      {renderContent()}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
      />

      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onAddToCart={handleAddToCart}
        onProductClick={handleProductClick}
      />

      <QuickView
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={quickViewProduct}
        onAddToCart={handleAddToCart}
        onViewDetails={handleProductClick}
        isInWishlist={quickViewProduct ? isInWishlist(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={handleNavigate}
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

// Main App wrapped with WishlistProvider
const App: React.FC = () => {
  return (
    <WishlistProvider>
      <AppContent />
    </WishlistProvider>
  );
};

export default App;