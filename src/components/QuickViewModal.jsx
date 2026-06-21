import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, ShoppingCart, Heart, Star } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export const QuickViewModal = ({ product, onClose }) => {
  const { cart, wishlist, addToCart, toggleWishlist } = useContext(ShopContext);

  if (!product) return null;

  const isInWishlist = wishlist.some(item => item.id === product.id);
  const cartItem = cart.find(item => item.id === product.id);
  const cartQty = cartItem ? cartItem.quantity : 0;

  // Star rating helper
  const renderStars = (rating = 0) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={14} 
          fill={i <= floor ? 'var(--warning)' : 'none'} 
          className={i <= floor ? 'text-warning' : 'text-secondary'}
          style={{ marginRight: '2px' }}
        />
      );
    }
    return stars;
  };

  // Close when clicking overlay background
  const handleOverlayClick = (e) => {
    if (e.target.id === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div 
      id="modal-overlay" 
      onClick={handleOverlayClick} 
      style={styles.overlay}
    >
      <div style={styles.modal} className="glass">
        {/* Close Button */}
        <button 
          onClick={onClose} 
          style={styles.closeBtn}
          title="Close Modal"
          className="hover-lift"
        >
          <X size={18} />
        </button>

        {/* Modal Layout Grid */}
        <div style={styles.grid}>
          {/* Image Container */}
          <div style={styles.imageCol}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={styles.image} 
            />
          </div>

          {/* Details Column */}
          <div style={styles.detailsCol}>
            <span style={styles.category} className="badge badge-accent glass">
              {product.category}
            </span>
            
            <h3 style={styles.title}>{product.title}</h3>

            {/* Rating */}
            <div style={styles.ratingRow}>
              <div style={styles.stars}>
                {renderStars(product.rating?.rate)}
              </div>
              <span style={styles.ratingText}>
                {product.rating?.rate} ({product.rating?.count} reviews)
              </span>
            </div>

            <hr style={styles.divider} />

            {/* Description */}
            <div style={styles.descSection}>
              <h5 style={styles.sectionHeader}>Overview</h5>
              <p style={styles.description}>{product.description}</p>
            </div>

            <hr style={styles.divider} />

            {/* Actions Panel */}
            <div style={styles.actionsPanel}>
              <div style={styles.priceCol}>
                <span style={styles.priceLabel}>Price</span>
                <span style={styles.price}>{formatCurrency(product.price)}</span>
              </div>

              <div style={styles.actionsBtnRow}>
                {/* Wishlist toggle */}
                <button 
                  onClick={() => toggleWishlist(product)} 
                  style={{
                    ...styles.wishlistBtn,
                    color: isInWishlist ? 'var(--danger)' : 'var(--text-secondary)'
                  }}
                  className="glass hover-lift"
                  title="Toggle Wishlist"
                >
                  <Heart size={18} fill={isInWishlist ? 'var(--danger)' : 'none'} />
                </button>

                {/* Add to cart */}
                <button 
                  onClick={() => addToCart(product)} 
                  style={{
                    ...styles.cartBtn,
                    backgroundColor: cartQty > 0 ? 'var(--success)' : 'var(--accent)',
                    boxShadow: cartQty > 0 
                      ? '0 4px 12px rgba(16, 185, 129, 0.2)' 
                      : '0 4px 12px rgba(99, 102, 241, 0.2)'
                  }}
                  className="hover-lift"
                >
                  <ShoppingCart size={16} style={{ marginRight: '8px' }} />
                  {cartQty > 0 ? `In Cart (${cartQty})` : 'Add To Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'var(--overlay-bg)',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
    padding: '20px',
  },
  modal: {
    width: '100%',
    maxWidth: '800px',
    maxHeight: '90vh',
    borderRadius: '16px',
    position: 'relative',
    overflowY: 'auto',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--modal-shadow)',
    padding: '32px',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
  },
  imageCol: {
    background: '#ffffff',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '340px',
    border: '1px solid var(--border-color)',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
  detailsCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  category: {
    marginBottom: '12px',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: '700',
    lineHeight: '1.3',
    color: 'var(--text-primary)',
    marginBottom: '10px',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  stars: {
    display: 'flex',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  divider: {
    width: '100%',
    border: 'none',
    borderTop: '1px solid var(--border-color)',
    margin: '16px 0',
  },
  descSection: {
    flexGrow: 1,
  },
  sectionHeader: {
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    marginBottom: '6px',
  },
  description: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    maxHeight: '140px',
    overflowY: 'auto',
  },
  actionsPanel: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 'auto',
    gap: '20px',
  },
  priceCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  priceLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
  },
  price: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  actionsBtnRow: {
    display: 'flex',
    gap: '12px',
  },
  wishlistBtn: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-card)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  cartBtn: {
    height: '44px',
    padding: '0 20px',
    borderRadius: '10px',
    border: 'none',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  }
};

export default QuickViewModal;
