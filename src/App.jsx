import React, { useState, useRef } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import QuickViewModal from './components/QuickViewModal';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import RecommendationSection from './components/RecommendationSection';

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [activeQuickView, setActiveQuickView] = useState(null);
  
  const catalogRef = useRef(null);

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={styles.wrapper}>
      {/* Navigation */}
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenWishlist={() => setIsWishlistOpen(true)} 
      />

      {/* Hero Banner Section */}
      <Hero onCtaClick={handleScrollToCatalog} />

      {/* Main Content Layout Container */}
      <main className="main-container" style={styles.main}>
        {/* Dynamic Catalog Grid Section */}
        <ProductGrid 
          onQuickView={setActiveQuickView} 
          gridRef={catalogRef} 
        />

        {/* Cross-Sell Recommendations */}
        <RecommendationSection onQuickView={setActiveQuickView} />

        {/* Analytics Widgets Dashboard */}
        <AnalyticsDashboard />
      </main>

      {/* Clean Footer Section */}
      <footer style={styles.footer} className="glass">
        <div className="main-container" style={styles.footerContent}>
          <div>
            <h4 style={styles.footerBrand}>SmartCart <span style={styles.logoAi}>AI</span></h4>
            <p style={styles.footerDesc}>Next-generation responsive e-commerce budgeting and financial planning MVP.</p>
          </div>
          <div style={styles.footerMeta}>
            <span>&copy; {new Date().getFullYear()} SmartCart AI Inc. All rights reserved.</span>
            <div style={styles.footerLinks}>
              <a href="#catalog-section" style={styles.link}>Browse Catalog</a>
              <span style={styles.bullet}>&bull;</span>
              <a href="#dashboard-insights" style={styles.link}>Insights Dashboard</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Slide drawers and Modals (overlay nodes) */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />

      <WishlistDrawer 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
      />

      {activeQuickView && (
        <QuickViewModal 
          product={activeQuickView} 
          onClose={() => setActiveQuickView(null)} 
        />
      )}
    </div>
  );
};

// Application Main wrapper with context provider
function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  footer: {
    marginTop: 'auto',
    borderTop: '1px solid var(--glass-border)',
    padding: '40px 0',
    backgroundColor: 'var(--bg-card)',
  },
  footerContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  footerBrand: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  logoAi: {
    background: 'linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '800',
  },
  footerDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    maxWidth: '450px',
  },
  footerMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '20px',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
  },
  footerLinks: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  },
  link: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontWeight: '500',
    ':hover': {
      color: 'var(--accent)',
    }
  },
  bullet: {
    color: 'var(--border-color)',
  }
};

export default App;
