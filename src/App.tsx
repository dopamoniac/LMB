import { useState, useCallback } from 'react';
import { Toaster, toast } from 'sonner';

// Hooks
import { useCart } from '@/hooks/useCart';
import { useScroll } from '@/hooks/useScroll';
import { useCalculator } from '@/hooks/useCalculator';

// UI Components
import { LuxuryLoader } from '@/components/ui/LuxuryLoader';
import { FloatingActions } from '@/components/ui/FloatingActions';
import { CartSidebar } from '@/components/ui/CartSidebar';
import { ProductDetailModal } from '@/components/ui/ProductDetailModal';
import { BackToTop } from '@/components/ui/BackToTop';

// Sections
import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { Catalogue } from '@/sections/Catalogue';
import { SizeGuide } from '@/sections/SizeGuide';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';

// Types
import type { Product } from '@/types';

const WHATSAPP_NUMBER = '21698297835';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedFamilyId, setSelectedFamilyId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { cart, totalItems, totalPrice, addToCart, updateQuantity, removeFromCart, clearCart, generateWhatsAppMessage } = useCart();
  const { showBackToTop, scrollToTop, scrollToSection } = useScroll();
  const { result: calculatorResult, handleCalculate } = useCalculator();

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
    toast.success(`${product.name} ajouté au panier`, {
      description: 'Cliquez sur le panier pour finaliser votre commande',
    });
  }, [addToCart]);

  const handleViewDetail = useCallback((product: Product, familyId: string) => {
    setSelectedProduct(product);
    setSelectedFamilyId(familyId);
    setIsDetailOpen(true);
  }, []);

  const handleVariantSelect = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleWhatsAppOrder = useCallback((product: Product) => {
    const message = `Bonjour, je suis intéressé par le modèle : ${product.name} (${product.price} TND).`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }, []);

  const handleCartCheckout = useCallback((notes: string) => {
    if (cart.length === 0) {
      toast.error('Votre panier est vide');
      return;
    }
    const message = generateWhatsAppMessage(notes);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    setIsCartOpen(false);
  }, [cart, generateWhatsAppMessage]);

  const handleNavigate = useCallback((sectionId: string) => {
    scrollToSection(sectionId);
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Toaster 
        position="bottom-center" 
        toastOptions={{
          style: {
            background: '#141414',
            color: '#fff',
            border: '1px solid #333',
          },
        }}
      />
      
      {isLoading && <LuxuryLoader onComplete={handleLoaderComplete} />}

      <Navigation
        cartCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      <main>
        <Hero onExplore={() => handleNavigate('catalogue')} />
        <Catalogue onAddToCart={handleAddToCart} onViewDetail={handleViewDetail} />
        <SizeGuide onCalculate={handleCalculate} result={calculatorResult} />
        <About />
        <Contact />
      </main>

      <Footer />

      <FloatingActions />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        totalPrice={totalPrice}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
        onCheckout={handleCartCheckout}
      />

      <ProductDetailModal
        product={selectedProduct}
        familyId={selectedFamilyId}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onVariantSelect={handleVariantSelect}
        onWhatsAppOrder={handleWhatsAppOrder}
      />

      <BackToTop isVisible={showBackToTop} onClick={scrollToTop} />

      {/* Mobile Cart Button */}
      {totalItems > 0 && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 right-20 w-14 h-14 rounded-full bg-[#141414] border border-[#00ff41] flex items-center justify-center text-white shadow-lg z-[999] md:hidden"
          aria-label={`Ouvrir le panier (${totalItems} articles)`}
        >
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#00ff41] text-[#0a0a0a] text-xs font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default App;
