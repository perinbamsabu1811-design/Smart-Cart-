import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ShoppingCart, Heart, Sun, Moon, Search, AlertTriangle, ShieldCheck } from 'lucide-react';

export const Navbar = ({ onOpenCart, onOpenWishlist }) => {
  const { 
    searchQuery, 
    setSearchQuery, 
    cartCount, 
    wishlist, 
    theme, 
    toggleTheme,
    cartTotal,
    budgetLimit,
    advisorData
  } = useContext(ShopContext);

  const wishlistCount = wishlist.length;
  const budgetUtilization = advisorData.utilizationPct;
  const isOverBudget = cartTotal > budgetLimit;

  return (
    <nav style={styles.nav} className="glass">
      <div style={styles.container} className="main-container">
        {/* Brand Logo */}
        <div style={styles.logoGroup} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={styles.logoIcon}>
            <span>S</span>
          </div>
          <span style={styles.logoText}>
            SmartCart<span style={styles.logoAi}>AI</span>
          </span>
        </div>

        {/* Real-Time Search Bar */}
        <div style={styles.searchContainer}>
          <Search size={18} style={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search products, brands, categories..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              style={styles.clearSearch}
              title="Clear search"
            >
              &times;
            </button>
          )}
        </div>

        {/* Action Controls */}
        <div style={styles.actions}>
          {/* Budget Health Quick Indicator */}
          {cartCount > 0 && (
            <div 
              style={styles.budgetIndicator} 
              title={isOverBudget ? 'Budget Exceeded!' : 'Budget Utilization'}
              className="glass"
            >
              {isOverBudget ? (
                <AlertTriangle size={14} className="text-danger" style={styles.pulse} />
              ) : (
                <ShieldCheck size={14} className="text-success" />
              )}
              <span style={{ 
                ...styles.budgetText,
                color: isOverBudget ? 'var(--danger)' : 'var(--text-secondary)'
              }}>
                {budgetUtilization}% Limit
              </span>
            </div>
          )}

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            style={styles.actionBtn} 
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            className="hover-lift"
          >
            {theme === 'dark' ? (
              <Sun size={20} className="text-warning" />
            ) : (
              <Moon size={20} className="text-secondary" />
            )}
          </button>

          {/* Wishlist Icon */}
          <button 
            onClick={onOpenWishlist} 
            style={styles.actionBtn} 
            title="Open Wishlist"
            className="hover-lift"
          >
            <Heart size={20} className={wishlistCount > 0 ? "text-danger" : ""} />
            {wishlistCount > 0 && (
              <span style={styles.badge} className="badge-danger">{wishlistCount}</span>
            )}
          </button>

          {/* Cart Icon */}
          <button 
            onClick={onOpenCart} 
            style={styles.cartBtn} 
            title="Open Cart"
            className="hover-lift"
          >
            <ShoppingCart size={20} style={{ marginRight: '6px' }} />
            <span style={styles.cartTotalText}>${cartTotal.toFixed(2)}</span>
            {cartCount > 0 && (
              <span style={styles.cartBadge}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 900,
    borderBottom: '1px solid var(--glass-border)',
    transition: 'background-color 0.3s ease, border-color 0.3s ease',
  },
  container: {
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    userSelect: 'none',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    fontWeight: '800',
    fontSize: '1.2rem',
    boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: 'var(--text-primary)',
  },
  logoAi: {
    background: 'linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '800',
    fontSize: '1.3rem',
    marginLeft: '2px',
  },
  searchContainer: {
    position: 'relative',
    flex: '0 1 420px',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-secondary)',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    height: '40px',
    padding: '0 36px 0 38px',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'all 0.2s ease',
    ':focus': {
      borderColor: 'var(--accent)',
      boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.15)',
      background: 'var(--bg-card)',
    }
  },
  clearSearch: {
    position: 'absolute',
    right: '10px',
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  budgetIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '500',
    border: '1px solid var(--glass-border)',
  },
  budgetText: {
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  actionBtn: {
    position: 'relative',
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  cartBtn: {
    position: 'relative',
    height: '40px',
    padding: '0 16px',
    borderRadius: '10px',
    border: 'none',
    background: 'var(--accent)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.85rem',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)',
  },
  cartTotalText: {
    marginLeft: '4px',
  },
  badge: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    minWidth: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    padding: '0 4px',
    boxShadow: '0 2px 5px rgba(239, 68, 68, 0.3)',
  },
  cartBadge: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    background: 'var(--danger)',
    color: '#ffffff',
    minWidth: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: '700',
    padding: '0 4px',
    border: '2px solid var(--accent)',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
  },
  pulse: {
    animation: 'pulse 1.5s infinite',
  }
};

export default Navbar;
