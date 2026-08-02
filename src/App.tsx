import React, { useState, useEffect } from 'react';
import { Language, Product, Review, CartItem, DeliveryRequest, BulkOrderRequest } from './types';
import { initialProducts } from './data/products';
import { initialReviews } from './data/reviews';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { AboutSection } from './components/AboutSection';
import { GasCalculator } from './components/GasCalculator';
import { MenuSection } from './components/MenuSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReviewModal } from './components/ReviewModal';
import { HomeServiceModal } from './components/HomeServiceModal';
import { BulkOrderModal } from './components/BulkOrderModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { ChatbotWidget } from './components/ChatbotWidget';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('about');
  
  // Products & Reviews State
  const [products] = useState<Product[]>(initialProducts);
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('golden_gas_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('golden_gas_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Rate Modal State
  const [isRateModalOpen, setIsRateModalOpen] = useState<boolean>(false);
  const [targetRateProduct, setTargetRateProduct] = useState<Product | null>(null);

  // Handle RTL & Language attributes on html tag
  useEffect(() => {
    const root = document.documentElement;
    if (lang === 'ar') {
      root.dir = 'rtl';
      root.lang = 'ar';
    } else {
      root.dir = 'ltr';
      root.lang = 'en';
    }
  }, [lang]);

  // Persist cart
  useEffect(() => {
    localStorage.setItem('golden_gas_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Persist reviews
  useEffect(() => {
    localStorage.setItem('golden_gas_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleAddToCart = (product: Product, quantity = 1, customKg?: number) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.customKg === customKg
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, customKg }];
      }
    });
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenRateModal = (product?: Product) => {
    setTargetRateProduct(product || null);
    setIsRateModalOpen(true);
  };

  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleAddDeliveryRequest = (req: DeliveryRequest) => {
    const saved = JSON.parse(localStorage.getItem('golden_gas_deliveries') || '[]');
    localStorage.setItem('golden_gas_deliveries', JSON.stringify([req, ...saved]));
  };

  const handleAddBulkRequest = (req: BulkOrderRequest) => {
    const saved = JSON.parse(localStorage.getItem('golden_gas_bulk_orders') || '[]');
    localStorage.setItem('golden_gas_bulk_orders', JSON.stringify([req, ...saved]));
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className={`min-h-screen bg-[#FAF7F2] text-stone-900 font-sans-natural pb-20 md:pb-0 ${lang === 'ar' ? 'font-arabic' : ''}`}>
      {/* Navbar */}
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
        {/* Active Section Renderer */}
        {activeSection === 'about' && (
          <AboutSection
            lang={lang}
            onNavigateToMenu={() => setActiveSection('menu')}
            onNavigateToDelivery={() => setActiveSection('homeservice')}
            onNavigateToBulk={() => setActiveSection('bulk')}
          />
        )}

        {activeSection === 'menu' && (
          <MenuSection
            lang={lang}
            products={products}
            onAddToCart={handleAddToCart}
            onOpenRateModal={handleOpenRateModal}
          />
        )}

        {activeSection === 'calculator' && (
          <GasCalculator
            lang={lang}
            onAddToCart={(product, qty, customKg) => {
              handleAddToCart(product, qty, customKg);
              setIsCartOpen(true);
            }}
          />
        )}

        {activeSection === 'homeservice' && (
          <HomeServiceModal
            lang={lang}
            onAddDeliveryRequest={handleAddDeliveryRequest}
          />
        )}

        {activeSection === 'bulk' && (
          <BulkOrderModal
            lang={lang}
            onAddBulkRequest={handleAddBulkRequest}
          />
        )}

        {activeSection === 'reviews' && (
          <ReviewsSection
            lang={lang}
            reviews={reviews}
            onOpenRateModal={() => handleOpenRateModal()}
          />
        )}

        {/* Global Gas Calculator banner when browsing menu or about */}
        {activeSection !== 'calculator' && (
          <div className="pt-6">
            <GasCalculator
              lang={lang}
              onAddToCart={(product, qty, customKg) => {
                handleAddToCart(product, qty, customKg);
                setIsCartOpen(true);
              }}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} onNavigate={(sec) => setActiveSection(sec)} />

      {/* Mobile Navigation Bar */}
      <MobileNav
        lang={lang}
        activeSection={activeSection}
        onNavigate={(section) => {
          setActiveSection(section);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Cart Drawer */}
      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Rating & Review Modal */}
      <ReviewModal
        lang={lang}
        isOpen={isRateModalOpen}
        onClose={() => setIsRateModalOpen(false)}
        products={products}
        targetProduct={targetRateProduct}
        onAddReview={handleAddReview}
      />

      {/* Floating AI Chatbot Widget */}
      <ChatbotWidget lang={lang} />
    </div>
  );
}
