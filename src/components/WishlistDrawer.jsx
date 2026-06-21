import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, Trash2, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { EmptyState } from './EmptyState';

export const WishlistDrawer = ({ isOpen, onClose }) => {
  const { wishlist, toggleWishlist, addToCart } = useContext(ShopContext);

  // Quick migrate: Adds to cart and clears from wishlist
  const handleMoveToCart = (product) => {
    addToCart(product);
    toggleWishlist(product);
  };

  return (
    <>
      {/* Overlay Background */}
      <div 
        className={`drawer-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose} 
      />

      {/* Drawer content container */}
      <aside className={`drawer-content ${isOpen ? 'active' : ''}`}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerTitleGroup}>
            <h3 style={styles.headerTitle}>Your Wishlist</h3>
            <span className="badge badge-accent glass" style={{ marginLeft: '8px' }}>
              {wishlist.length} saved
            </span>
          </div>
          <button 
            onClick={onClose} 
            style={styles.closeBtn} 
            title="Close Drawer"
            className="hover-lift"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div style={styles.body}>
          {wishlist.length === 0 ? (
            <EmptyState type="wishlist" onAction={onClose} />
          ) : (
            <div style={styles.itemList}>
              {wishlist.map(item => (
                <div key={item.id} style={styles.itemCard} className="glass">
                  <div style={styles.imgBox}>
                    <img src={item.image} alt={item.title} style={styles.itemImg} />
                  </div>
                  
                  <div style={styles.itemDetails}>
                    <h5 style={styles.itemTitle} title={item.title}>{item.title}</h5>
                    <span style={styles.itemCat}>{item.category}</span>
                    <span style={styles.itemPrice}>{formatCurrency(item.price)}</span>
                  </div>

                  <div style={styles.itemControls}>
                    {/* Move to Cart */}
                    <button 
                      onClick={() => handleMoveToCart(item)} 
                      style={styles.moveToCartBtn}
                      className="hover-lift"
                      title="Move to Cart"
                    >
                      <ShoppingCart size={14} style={{ marginRight: '4px' }} />
                      Add
                    </button>
                    {/* Delete */}
                    <button 
                      onClick={() => toggleWishlist(item)} 
                      style={styles.deleteBtn}
                      title="Remove from Wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

const styles = {
  header: {
    padding: '20px 24px',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitleGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  closeBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  body: {
    flexGrow: 1,
    overflowY: 'auto',
    padding: '20px 24px',
  },
  itemList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  itemCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid var(--glass-border)',
  },
  imgBox: {
    width: '60px',
    height: '60px',
    borderRadius: '8px',
    background: '#ffffff',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border-color)',
    flexShrink: 0,
  },
  itemImg: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
  itemDetails: {
    flexGrow: 1,
    minWidth: 0,
  },
  itemTitle: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    marginBottom: '2px',
  },
  itemCat: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    display: 'block',
    textTransform: 'capitalize',
    marginBottom: '2px',
  },
  itemPrice: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--accent)',
  },
  itemControls: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '8px',
  },
  moveToCartBtn: {
    background: 'var(--accent)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '6px 10px',
    fontSize: '0.75rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(99,102,241,0.2)',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    ':hover': {
      color: 'var(--danger)',
    }
  }
};

export default WishlistDrawer;
