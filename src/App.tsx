import React, { useState, useEffect } from 'react';
import { NavigationTab, Destination, ExperienceItem, CartItem, OrderRecord, StoreProduct } from './types';
import { DESTINATIONS, EXPERIENCES, STORE_PRODUCTS } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { SavedDrawer } from './components/SavedDrawer';
import { BookingModal } from './components/BookingModal';
import { PermitModal } from './components/PermitModal';
import { DestinationQuickViewModal } from './components/DestinationQuickViewModal';
import { HeritageChatWidget } from './components/HeritageChatWidget';

// Pages
import { HomePage } from './pages/HomePage';
import { AtlasPage } from './pages/AtlasPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { PlannerPage } from './pages/PlannerPage';
import { MagazinePage } from './pages/MagazinePage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { FieldNotebookPage } from './pages/FieldNotebookPage';
import { EventsPage } from './pages/EventsPage';
import { ShopPage } from './pages/ShopPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  
  // Saved items state
  const [savedDestinations, setSavedDestinations] = useState<Destination[]>([
    DESTINATIONS[0], // Cố Đô Huế
    DESTINATIONS[4]  // Fansipan
  ]);
  const [savedExperiences, setSavedExperiences] = useState<ExperienceItem[]>([
    EXPERIENCES[0]   // Thịt trâu gác bếp
  ]);

  // Shopping cart & orders state
  const [cart, setCart] = useState<CartItem[]>([
    { product: STORE_PRODUCTS[0], quantity: 1 }
  ]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  // Modals state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [bookingExperience, setBookingExperience] = useState<ExperienceItem | null>(null);
  const [permitDestination, setPermitDestination] = useState<Destination | null>(null);
  const [inspectDestination, setInspectDestination] = useState<Destination | null>(null);

  // Article bookmark state
  const [isArticleBookmarked, setIsArticleBookmarked] = useState(true);

  // Global key listener for ⌘K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Save/Unsave destination
  const handleToggleSaveDestination = (dest: Destination) => {
    setSavedDestinations(prev => {
      const exists = prev.some(d => d.id === dest.id);
      if (exists) {
        return prev.filter(d => d.id !== dest.id);
      } else {
        return [...prev, dest];
      }
    });
  };

  const handleRemoveSavedDestination = (id: string) => {
    setSavedDestinations(prev => prev.filter(d => d.id !== id));
  };

  const handleRemoveSavedExperience = (id: string) => {
    setSavedExperiences(prev => prev.filter(e => e.id !== id));
  };

  // Inspect destination
  const handleSelectDestination = (id: string) => {
    const found = DESTINATIONS.find(d => d.id === id);
    if (found) {
      setInspectDestination(found);
    }
  };

  // Select experience
  const handleSelectExperience = (id: string) => {
    const found = EXPERIENCES.find(e => e.id === id);
    if (found) {
      setBookingExperience(found);
    }
  };

  // Handle plan trip with destination
  const handlePlanTripWithDestination = (dest: Destination) => {
    // Navigate to planner
    setActiveTab('planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add booked experience to saved list
  const handleConfirmBooking = (details: { date: string; guests: number; notes: string }) => {
    if (bookingExperience) {
      if (!savedExperiences.some(e => e.id === bookingExperience.id)) {
        setSavedExperiences(prev => [...prev, bookingExperience]);
      }
      alert(`Đã thêm trải nghiệm "${bookingExperience.title}" (${details.guests} khách) vào Lịch trình du lịch ngày ${details.date}!`);
    }
  };

  // Scroll to top on tab switch
  const handleTabChange = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart handlers
  const handleAddToCart = (product: StoreProduct, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.inStock, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity: Math.min(product.inStock, quantity) }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.product.id === productId
            ? { ...item, quantity: Math.min(item.product.inStock, item.quantity + delta) }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders(prev => [order, ...prev]);
  };

  const totalSavedCount = savedDestinations.length + savedExperiences.length;
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfae7] text-[#1c1c11] selection:bg-[#c1ecd4] selection:text-[#002114]">
      
      {/* Universal Fixed Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        savedCount={totalSavedCount}
        cartCount={totalCartCount}
        openSavedDrawer={() => setSavedDrawerOpen(true)}
        openCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Page Viewport Container */}
      <main className="flex-1 w-full pt-20">
        {activeTab === 'home' && (
          <HomePage
            onNavigateTab={handleTabChange}
            onSelectDestination={handleSelectDestination}
            onSelectExperience={handleSelectExperience}
          />
        )}

        {activeTab === 'atlas' && (
          <AtlasPage
            onSelectDestination={handleSelectDestination}
            onOpenPermitModal={(dest) => setPermitDestination(dest)}
            onPlanTripWithDestination={handlePlanTripWithDestination}
            onNavigateTab={handleTabChange}
          />
        )}

        {activeTab === 'destinations' && (
          <DestinationsPage
            onSelectDestination={handleSelectDestination}
            onPlanTripWithDestination={handlePlanTripWithDestination}
          />
        )}

        {activeTab === 'experiences' && (
          <ExperiencesPage
            onOpenBookingModal={(exp) => setBookingExperience(exp)}
          />
        )}

        {activeTab === 'planner' && (
          <PlannerPage />
        )}

        {activeTab === 'magazine' && (
          <MagazinePage
            onNavigateTab={handleTabChange}
            onSelectStory={() => handleTabChange('article')}
          />
        )}

        {activeTab === 'article' && (
          <ArticleDetailPage
            onNavigateTab={handleTabChange}
            isBookmarked={isArticleBookmarked}
            onToggleBookmark={() => setIsArticleBookmarked(!isArticleBookmarked)}
          />
        )}

        {activeTab === 'field-notebook' && (
          <FieldNotebookPage
            onSelectDestination={handleSelectDestination}
          />
        )}

        {activeTab === 'events' && (
          <EventsPage
            onSelectStory={() => handleTabChange('article')}
          />
        )}

        {activeTab === 'shop' && (
          <ShopPage
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            orders={orders}
            onCompleteOrder={handleCompleteOrder}
          />
        )}
      </main>

      {/* Universal Branded Footer */}
      <Footer setActiveTab={handleTabChange} />

      {/* Global Command Palette (⌘K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectDestination={handleSelectDestination}
        onSelectExperience={handleSelectExperience}
        onNavigateTab={handleTabChange}
      />

      {/* Saved Bookmarks Drawer */}
      <SavedDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedDestinations={savedDestinations}
        savedExperiences={savedExperiences}
        onRemoveDestination={handleRemoveSavedDestination}
        onRemoveExperience={handleRemoveSavedExperience}
        onSelectDestination={handleSelectDestination}
        onSelectExperience={handleSelectExperience}
        onNavigateTab={handleTabChange}
      />

      {/* Booking Experience Modal */}
      <BookingModal
        experience={bookingExperience}
        isOpen={Boolean(bookingExperience)}
        onClose={() => setBookingExperience(null)}
        onConfirm={handleConfirmBooking}
      />

      {/* Permit Registration Modal */}
      <PermitModal
        destination={permitDestination}
        isOpen={Boolean(permitDestination)}
        onClose={() => setPermitDestination(null)}
      />

      {/* Destination Quick View Inspector Modal */}
      <DestinationQuickViewModal
        destination={inspectDestination}
        isOpen={Boolean(inspectDestination)}
        onClose={() => setInspectDestination(null)}
        isSaved={Boolean(inspectDestination && savedDestinations.some(d => d.id === inspectDestination.id))}
        onToggleSave={handleToggleSaveDestination}
        onPlanTripWithDestination={handlePlanTripWithDestination}
        onViewDeepDiveStory={() => handleTabChange('article')}
      />

      {/* AI Heritage & Expedition Assistant */}
      <HeritageChatWidget
        activeTab={activeTab}
        onNavigateTab={handleTabChange}
      />

    </div>
  );
}
