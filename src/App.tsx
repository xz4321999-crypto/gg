/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { CartToastItem, CartToastStack } from './components/CartToast';
import { Footer } from './components/Footer';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { ProductModal } from './components/ProductModal';
import {
  YOUTUBE_PLAYLIST,
  YouTubeMusicPlayer,
  YouTubeMusicPlayerHandle,
} from './components/YouTubeMusicPlayer';
import { PRODUCTS } from './data/catalog';
import { AllBestsellersPage } from './pages/AllBestsellersPage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoriesBrandsPage } from './pages/CategoriesBrandsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PromotionsPage } from './pages/PromotionsPage';
import { CartItem, CategoryId, PageId, Product } from './types';
import { SevenGroupId } from './utils/productTypes';

const CART_STORAGE_KEY = 'gear_pro_store_cart_v1';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(PageId.Home);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(CategoryId.All);
  const [selectedBestsellerGroup, setSelectedBestsellerGroup] = useState<'ALL' | SevenGroupId>('ALL');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(70);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [toasts, setToasts] = useState<CartToastItem[]>([]);
  const toastTimersRef = useRef<Record<string, number>>({});
  const musicPlayerRef = useRef<YouTubeMusicPlayerHandle>(null);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      musicPlayerRef.current?.pause();
      setIsMusicPlaying(false);
    } else {
      musicPlayerRef.current?.play(activeTrackIndex);
      setIsMusicPlaying(true);
    }
  }, [isMusicPlaying, activeTrackIndex]);

  const handleSelectTrack = useCallback((index: number) => {
    setActiveTrackIndex(index);
    setIsMusicPlaying(true);
    musicPlayerRef.current?.selectTrack(index);
  }, []);

  const handleNextTrack = useCallback(() => {
    const nextIndex = (activeTrackIndex + 1) % YOUTUBE_PLAYLIST.length;
    handleSelectTrack(nextIndex);
  }, [activeTrackIndex, handleSelectTrack]);

  const handleChangeMusicVolume = useCallback((delta: number) => {
    setMusicVolume((prev) => {
      const next = Math.max(0, Math.min(100, prev + delta));
      musicPlayerRef.current?.setVolume(next);
      return next;
    });
  }, []);

  const dismissToast = useCallback((id: string) => {
    const timer = toastTimersRef.current[id];
    if (timer !== undefined) {
      window.clearTimeout(timer);
      delete toastTimersRef.current[id];
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  useEffect(() => {
    const clearPersistedCart = () => {
      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    };

    const resetCartOnExit = () => {
      clearPersistedCart();
      setCart([]);
      setCartOpen(false);
      setToasts([]);
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        resetCartOnExit();
      }
    };

    clearPersistedCart();
    window.addEventListener('pagehide', resetCartOnExit);
    window.addEventListener('beforeunload', resetCartOnExit);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('pagehide', resetCartOnExit);
      window.removeEventListener('beforeunload', resetCartOnExit);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    const toastId = `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => {
      const next = [...prev, { id: toastId, product, quantity }];
      if (next.length > 3) {
        const dropped = next.slice(0, next.length - 3);
        dropped.forEach((item) => {
          const t = toastTimersRef.current[item.id];
          if (t !== undefined) {
            window.clearTimeout(t);
            delete toastTimersRef.current[item.id];
          }
        });
        return next.slice(-3);
      }
      return next;
    });

    toastTimersRef.current[toastId] = window.setTimeout(() => {
      dismissToast(toastId);
    }, 3500);
  };

  const handleAddItemsToCart = (items: CartItem[]) => {
    items.forEach((item) => handleAddToCart(item.product, item.quantity));
    setCartOpen(true);
  };

  const handleAddBundle = () => {
    const mouse = PRODUCTS.find((p) => p.id === 'logitech-g-pro-x-superlight-2');
    const keyboard = PRODUCTS.find((p) => p.id === 'keychron-k2-max');
    if (mouse) handleAddToCart(mouse, 1);
    if (keyboard) handleAddToCart(keyboard, 1);
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleBrowseCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setActivePage(PageId.Catalog);
    setTimeout(() => {
      const el = document.getElementById('catalog-browser');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleSelectBestsellerGroup = (group: 'ALL' | SevenGroupId) => {
    setSelectedBestsellerGroup(group);
    setActivePage(PageId.Bestsellers);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B192C] text-white">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        selectedBestsellerGroup={selectedBestsellerGroup}
        onSelectBestsellerGroup={handleSelectBestsellerGroup}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        musicVolume={musicVolume}
        onChangeMusicVolume={handleChangeMusicVolume}
        activeTrackIndex={activeTrackIndex}
        onSelectTrack={handleSelectTrack}
        onNextTrack={handleNextTrack}
      />

      <main className="flex-1">
        {activePage === PageId.Home && (
          <HomePage
            onNavigate={(page) => {
              setActivePage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBrowseCategory={handleBrowseCategory}
            onSelectProduct={setModalProduct}
            onAddToCart={handleAddToCart}
            onAddItemsToCart={handleAddItemsToCart}
            onOpenPrivacyPolicy={() => setPrivacyOpen(true)}
          />
        )}

        {activePage === PageId.Catalog && (
          <CatalogPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            onSelectProduct={setModalProduct}
            onNavigate={setActivePage}
          />
        )}

        {activePage === PageId.Bestsellers && (
          <AllBestsellersPage
            selectedGroup={selectedBestsellerGroup}
            onSelectGroup={setSelectedBestsellerGroup}
            onAddToCart={handleAddToCart}
            onSelectProduct={setModalProduct}
          />
        )}

        {activePage === PageId.CategoriesBrands && (
          <CategoriesBrandsPage
            initialCategory={
              selectedCategory === CategoryId.All
                ? CategoryId.MiceAndPads
                : selectedCategory
            }
            onAddToCart={handleAddToCart}
            onSelectProduct={setModalProduct}
            onNavigate={setActivePage}
          />
        )}

        {activePage === PageId.Promotions && (
          <PromotionsPage
            onAddBundle={handleAddBundle}
            onAddToCart={handleAddToCart}
            onBrowseCategory={handleBrowseCategory}
            onNavigate={setActivePage}
          />
        )}

        {activePage === PageId.Checkout && (
          <CheckoutPage
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onAddToCart={handleAddToCart}
            onClearCart={handleClearCart}
            onNavigate={setActivePage}
          />
        )}

        {activePage === PageId.Contact && <ContactPage />}
      </main>

      <Footer
        onNavigate={setActivePage}
        onOpenPrivacyPolicy={() => setPrivacyOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onGoToCheckout={() => setActivePage(PageId.Checkout)}
        onNavigate={setActivePage}
      />

      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <AnimatePresence>
        {showIntro && <IntroSplash onEnter={() => setShowIntro(false)} />}
      </AnimatePresence>

      <CartToastStack
        toasts={toasts}
        onDismiss={dismissToast}
        onOpenCart={() => setCartOpen(true)}
      />

      <YouTubeMusicPlayer
        ref={musicPlayerRef}
        activeTrackIndex={activeTrackIndex}
        volume={musicVolume}
        onTrackChange={setActiveTrackIndex}
      />
    </div>
  );
}
