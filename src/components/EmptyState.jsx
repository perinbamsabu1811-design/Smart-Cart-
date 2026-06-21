import React from 'react';
import { ShoppingBag, Heart, Search, Sparkles } from 'lucide-react';

/**
 * Renders illustrated empty states with a call to action.
 * @param {string} type - 'cart' | 'wishlist' | 'search'
 * @param {function} onAction - Action click handler
 * @param {string} query - Searched term (for search type)
 */
export const EmptyState = ({ type = 'cart', onAction, query = '' }) => {
  const configs = {
    cart: {
      icon: <ShoppingBag size={48} strokeWidth={1.5} className="text-secondary" />,
      title: 'Your shopping cart is empty',
      description: 'Looks like you haven\'t added any items to your cart yet. Explore our premium catalog and unlock spending insights.',
      actionText: 'Explore Catalog',
      iconBg: 'rgba(99, 102, 241, 0.1)'
    },
    wishlist: {
      icon: <Heart size={48} strokeWidth={1.5} className="text-secondary" />,
      title: 'Your wishlist is empty',
      description: 'Use the wishlist to buffer items and plan your purchases. This improves your Shopping Health Score!',
      actionText: 'Find Products',
      iconBg: 'rgba(239, 68, 68, 0.1)'
    },
    search: {
      icon: <Search size={48} strokeWidth={1.5} className="text-secondary" />,
      title: 'No search results found',
      description: `We couldn't find any products matching "${query}". Try adjusting your keywords or category filters.`,
      actionText: 'Clear Filters',
      iconBg: 'rgba(245, 158, 11, 0.1)'
    }
  };

  const current = configs[type] || configs.cart;

  return (
    <div style={styles.container}>
      <div 
        style={{ 
          ...styles.iconContainer, 
          backgroundColor: current.iconBg 
        }}
        className="glass"
      >
        {current.icon}
      </div>
      <h3 style={styles.title}>{current.title}</h3>
      <p style={styles.description}>{current.description}</p>
      {onAction && (
        <button 
          onClick={onAction}
          style={styles.button}
          className="hover-lift"
        >
          <Sparkles size={16} style={{ marginRight: '6px' }} />
          {current.actionText}
        </button>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 24px',
    textAlign: 'center',
    maxWidth: '400px',
    margin: '0 auto',
  },
  iconContainer: {
    width: '80px',
    height: '80px',
    borderRadius: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
    border: '1px solid var(--glass-border)',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  description: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '24px',
  },
  button: {
    background: 'var(--accent)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '10px 20px',
    fontSize: '0.9rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)',
  }
};
export default EmptyState;
