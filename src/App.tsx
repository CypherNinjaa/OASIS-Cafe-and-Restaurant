import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  HERO_DISHES,
  FULL_MENU_ITEMS,
  type OasisDish,
} from './data/oasisData';
import { HeroCarousel } from './components/HeroCarousel';
import { MarqueeAndPromise } from './components/MarqueeAndPromise';
import { BentoCollage } from './components/BentoCollage';
import { MenuSection } from './components/MenuSection';
import { CraftSteps } from './components/CraftSteps';
import { TableConfigurator } from './components/TableConfigurator';
import { PassReviews } from './components/PassReviews';
import { FooterCta } from './components/FooterCta';
import { MobileBottomDock } from './components/MobileBottomDock';
import { FullMenuPage } from './components/FullMenuPage';
import { LegalPage } from './components/LegalPage';
import {
  TableTrayDrawer,
  BookingModal,
  type CartEntry,
} from './components/OrderAndBookingDrawers';

type ActiveView = 'home' | 'menu' | 'legal';

function getViewFromLocation(): ActiveView {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/menu') return 'menu';
  if (hash === '#/legal' || hash === '#/terms' || hash === '#/privacy') {
    return 'legal';
  }
  return 'home';
}

const VIEW_SEO: Record<ActiveView, { title: string; description: string }> = {
  home: {
    title:
      'Oasis Cafe & Restro — Best Cafe & Restaurant on Boring Road Chauraha, Patna',
    description:
      'Oasis Cafe & Restro at Jagdish Complex, Boring Road Chauraha, Patna. 250+ Tandoor, North Indian, Chinese, South Indian, Pasta, Cold Coffee & Shakes. 10% Opening & Student ID Discount, 15% Birthday & Kitty Party Offer. Book a table on WhatsApp.',
  },
  menu: {
    title:
      'Full Menu (256 Dishes) — Oasis Cafe & Restro, Boring Road Chauraha, Patna',
    description:
      'Explore the complete 256-item menu of Oasis Cafe & Restro, Boring Road Chauraha, Patna: Paneer Tikka, Hyderabadi Biryani, Butter Chicken, Dosas, Cold Coffee, Shakes, Mojitos & Desserts.',
  },
  legal: {
    title:
      'Terms, Offers & Privacy Policy — Oasis Cafe & Restro, Boring Road, Patna',
    description:
      'Billing & GST counter policy, Student ID & Opening discount terms, WhatsApp order policy, and guest review privacy details for Oasis Cafe & Restro, Patna.',
  },
};

export function App() {
  const [view, setView] = useState<ActiveView>(() => getViewFromLocation());
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [slotId, setSlotId] = useState('dinner');

  useEffect(() => {
    const onHashChange = () => {
      setView(getViewFromLocation());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keep document title & meta description synchronized per view for Googlebot & UX
  useEffect(() => {
    const meta = VIEW_SEO[view];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [view]);

  const openFullMenu = () => {
    window.history.pushState(null, '', '#/menu');
    setView('menu');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openLegal = () => {
    window.history.pushState(null, '', '#/legal');
    setView('legal');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const backToHome = () => {
    window.history.pushState(null, '', '#top');
    setView('home');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAddDish = (dish: OasisDish) => {
    setQuantities((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] ?? 0) + 1,
    }));
  };

  const handleDecrementDish = (dishId: string) => {
    setQuantities((prev) => {
      const curr = prev[dishId] ?? 0;
      if (curr <= 1) {
        const next = { ...prev };
        delete next[dishId];
        return next;
      }
      return { ...prev, [dishId]: curr - 1 };
    });
  };

  const handleClearCart = () => setQuantities({});

  const cartItems: CartEntry[] = useMemo(() => {
    return FULL_MENU_ITEMS.filter((d) => (quantities[d.id] ?? 0) > 0).map(
      (d) => ({
        dish: d,
        qty: quantities[d.id],
      }),
    );
  }, [quantities]);

  const cartCount = useMemo(
    () => Object.values(quantities).reduce((sum, n) => sum + n, 0),
    [quantities],
  );

  return (
    <MotionConfig reducedMotion="user">
      {view === 'menu' ? (
        <FullMenuPage
          quantities={quantities}
          cartCount={cartCount}
          onAddDish={handleAddDish}
          onDecrementDish={handleDecrementDish}
          onOpenCart={() => setIsTrayOpen(true)}
          onBackHome={backToHome}
          onOpenLegal={openLegal}
        />
      ) : view === 'legal' ? (
        <LegalPage onBackHome={backToHome} onOpenFullMenu={openFullMenu} />
      ) : (
        <div className="min-h-screen bg-[#331A00] text-[#4B2800]">
          <HeroCarousel
            dishes={HERO_DISHES}
            cartCount={cartCount}
            onAddDish={handleAddDish}
            onOpenCart={() => setIsTrayOpen(true)}
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenFullMenu={openFullMenu}
          />

          <main>
            <MarqueeAndPromise />

            <BentoCollage onOpenFullMenu={openFullMenu} />

            <MenuSection
              dishes={HERO_DISHES}
              quantities={quantities}
              onAddDish={handleAddDish}
              onDecrementDish={handleDecrementDish}
              onOpenFullMenu={openFullMenu}
            />

            <CraftSteps />

            <TableConfigurator
              guests={guests}
              onChangeGuests={setGuests}
              slotId={slotId}
              onChangeSlot={setSlotId}
              onReserveClick={() => setIsBookingOpen(true)}
            />

            <PassReviews />
          </main>

          <FooterCta
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenFullMenu={openFullMenu}
            onOpenLegal={openLegal}
          />

          <MobileBottomDock
            cartCount={cartCount}
            onOpenCart={() => setIsTrayOpen(true)}
          />
        </div>
      )}

      <TableTrayDrawer
        isOpen={isTrayOpen}
        onClose={() => setIsTrayOpen(false)}
        items={cartItems}
        onAddDish={handleAddDish}
        onDecrementDish={handleDecrementDish}
        onClearCart={handleClearCart}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        guests={guests}
        slotId={slotId}
        onChangeGuests={setGuests}
        onChangeSlot={setSlotId}
      />
    </MotionConfig>
  );
}

export default App;
