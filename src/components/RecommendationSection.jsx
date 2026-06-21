import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Sparkles, Eye, ShoppingCart, Star } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export const RecommendationSection = ({ onQuickView }) => {
  const { recommendedProducts, addToCart, cart } = useContext(ShopContext);

  if (recommendedProducts.length === 0) return null;

  // Star Ratings renderer
  const renderStars = (rating = 0) => {
    const stars = [];
    const floor = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={11} 
          fill={i <= floor ? 'var(--warning)' : 'none'} 
          className={i <= floor ? 'text-warning' : 'text-secondary'}
          style={{ marginRight: '1px' }}
        />
      );
    }
    return stars;
  };

  return (
    <section style={styles.section} className="glass">
      <div style={styles.header}>
        <div style={styles.headerTitleGroup}>
          <Sparkles size={18} className="text-accent" />
          <h4 style={styles.title}>Smart Advisor Recommendations</h4>
        </div>
        <span style={styles.subtext}>
          {cart.length > 0 
            ? 'Cross-referenced with your current cart categories' 
            : 'Popular recommendations based on store rating data'}
        </span>
      </div>

      <div style={styles.grid}>
        {recommendedProducts.map(product => (
          <div key={product.id} style={styles.card} className="glass">
            {/* Image Box */}
            <div style={styles.imageBox}>
              <img src={product.image} alt={product.title} style={styles.image} />
            </div>

            {/* Content Details */}
            <div style={styles.details}>
              {/* Reason Label */}
              <span style={styles.reasonBadge} className="badge badge-accent">
                {product.reason}
              </span>

              <h5 style={styles.cardTitle} title={product.title}>
                {product.title}
              </h5>

              {/* Rating */}
              <div style={styles.ratingRow}>
                <div style={styles.stars}>
                  {renderStars(product.rating?.rate)}
                </div>
                <span style={styles.ratingText}>
                  {product.rating?.rate} ({product.rating?.count})
                </span>
              </div>

              {/* Footer */}
              <div style={styles.cardFooter}>
                <span style={styles.price}>{formatCurrency(product.price)}</span>
                
                <div style={styles.actions}>
                  <button
                    onClick={() => onQuickView(product)}
                    style={styles.actionBtn}
                    title="Quick View"
                    className="hover-lift glass"
                  >
                    <Eye size={12} />
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    style={styles.buyBtn}
                    title="Add to Cart"
                    className="hover-lift"
                  >
                    <ShoppingCart size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '24px',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--glass-border)',
    marginTop: '40px',
    marginBottom: '20px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginBottom: '20px',
    borderBottom: '1px solid var(--glass-border)',
    paddingBottom: '12px',
  },
  headerTitleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  title: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  subtext: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
  },
  card: {
    display: 'flex',
    gap: '12px',
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid var(--glass-border)',
    alignItems: 'center',
  },
  imageBox: {
    width: '64px',
    height: '64px',
    borderRadius: '6px',
    background: '#ffffff',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border-color)',
    flexShrink: 0,
  },
  image: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
  details: {
    flexGrow: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  reasonBadge: {
    fontSize: '0.55rem',
    padding: '2px 6px',
    marginBottom: '2px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: 'inline-block',
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  cardTitle: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  stars: {
    display: 'flex',
  },
  ratingText: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '2px',
  },
  price: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  actions: {
    display: 'flex',
    gap: '6px',
  },
  actionBtn: {
    width: '24px',
    height: '24px',
    borderRadius: '4px',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  buyBtn: {
    width: '24px',
    height: '24px',
    borderRadius: '4px',
    border: 'none',
    backgroundColor: 'var(--accent)',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  }
};

export default RecommendationSection;
