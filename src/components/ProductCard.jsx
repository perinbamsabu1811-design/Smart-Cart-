import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export const ProductCard = ({ product, onQuickView }) => {
  const { cart, wishlist, addToCart, toggleWishlist } = useContext(ShopContext);

  const isInWishlist = wishlist.some(item => item.id === product.id);
  const cartItem = cart.find(item => item.id === product.id);
  const cartQty = cartItem ? cartItem.quantity : 0;

  // Star Ratings renderer
  const renderStars = (rating = 0) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={12} 
          fill={i <= floor ? 'var(--warning)' : 'none'} 
          className={i <= floor ? 'text-warning' : 'text-secondary'}
          style={{ marginRight: '1px' }}
        />
      );
    }
    return stars;
  };

  return (
    <article style={styles.card} className="hover-lift">
      {/* Product Image Panel */}
      <div style={styles.imagePanel}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={styles.image}
          loading="lazy"
        />

        {/* Hot Actions Floating Icons */}
        <div style={styles.floatingActions}>
          <button 
            onClick={() => toggleWishlist(product)} 
            style={{ 
              ...styles.floatingBtn,
              color: isInWishlist ? 'var(--danger)' : 'var(--text-secondary)'
            }}
            title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            className="glass"
          >
            <Heart size={16} fill={isInWishlist ? 'var(--danger)' : 'none'} />
          </button>
          <button 
            onClick={() => onQuickView(product)} 
            style={styles.floatingBtn}
            title="Quick View"
            className="glass"
          >
            <Eye size={16} />
          </button>
        </div>

        {/* Category Tag */}
        <span style={styles.categoryBadge} className="badge badge-accent glass">
          {product.category}
        </span>
      </div>

      {/* Product Details Panel */}
      <div style={styles.detailsPanel}>
        <h4 style={styles.title} title={product.title}>
          {product.title}
        </h4>

        {/* Rating Row */}
        <div style={styles.ratingRow}>
          <div style={styles.starsGroup}>
            {renderStars(product.rating?.rate)}
          </div>
          <span style={styles.ratingText}>
            {product.rating?.rate} ({product.rating?.count})
          </span>
        </div>

        {/* Card Footer Price & Buy Trigger */}
        <div style={styles.footerRow}>
          <span style={styles.price}>{formatCurrency(product.price)}</span>
          <button 
            onClick={() => addToCart(product)} 
            style={{
              ...styles.addToCartBtn,
              backgroundColor: cartQty > 0 ? 'var(--success)' : 'var(--accent)',
              boxShadow: cartQty > 0 
                ? '0 4px 12px rgba(16, 185, 129, 0.2)' 
                : '0 4px 12px rgba(99, 102, 241, 0.2)'
            }}
            className="hover-lift"
          >
            <ShoppingCart size={14} style={{ marginRight: '6px' }} />
            {cartQty > 0 ? `In Cart (${cartQty})` : 'Add To Cart'}
          </button>
        </div>
      </div>
    </article>
  );
};

const styles = {
  card: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    position: 'relative',
    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  },
  imagePanel: {
    position: 'relative',
    width: '100%',
    height: '200px',
    background: '#ffffff', // Ensures product transparency looks neat
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderBottom: '1px solid var(--border-color)',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
    transition: 'transform 0.4s ease',
    // Hover zoom is handled via CSS file class modifiers, styled here as basic logic or scale
  },
  floatingActions: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 10,
  },
  floatingBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    outline: 'none',
  },
  categoryBadge: {
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    zIndex: 10,
    fontSize: '0.65rem',
  },
  detailsPanel: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    gap: '8px',
  },
  title: {
    fontSize: '0.92rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    lineHeight: '1.4',
    height: '40px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  starsGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: '8px',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  addToCartBtn: {
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '8px 12px',
    fontSize: '0.75rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  }
};

export default ProductCard;
