import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './Skeleton';
import { EmptyState } from './EmptyState';
import { Sparkles, Grid, ListFilter } from 'lucide-react';

export const ProductGrid = ({ onQuickView, gridRef }) => {
  const { 
    products, 
    loading, 
    error, 
    searchQuery, 
    setSearchQuery,
    selectedCategory, 
    setSelectedCategory 
  } = useContext(ShopContext);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: "electronics", name: 'Electronics' },
    { id: "jewelery", name: 'Jewelry' },
    { id: "men's clothing", name: "Men's Clothing" },
    { id: "women's clothing", name: "Women's Clothing" }
  ];

  // Client filtering
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  if (error) {
    return (
      <div style={styles.errorContainer} className="glass">
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  return (
    <section ref={gridRef} id="catalog-section" style={styles.gridSection}>
      {/* Category Filter Navigation Bar */}
      <div style={styles.filterBar}>
        <div style={styles.filterHeader}>
          <ListFilter size={18} className="text-accent" />
          <h2 style={styles.filterTitle}>Explore Catalogue</h2>
        </div>
        
        <div style={styles.categoryPills}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                ...styles.pillBtn,
                backgroundColor: selectedCategory === cat.id ? 'var(--accent)' : 'var(--bg-card)',
                color: selectedCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                borderColor: selectedCategory === cat.id ? 'var(--accent)' : 'var(--border-color)'
              }}
              className="hover-lift"
            >
              {selectedCategory === cat.id && <Sparkles size={12} style={{ marginRight: '6px' }} />}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <div style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <EmptyState 
          type="search" 
          query={searchQuery || selectedCategory} 
          onAction={clearFilters} 
        />
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </section>
  );
};

const styles = {
  gridSection: {
    padding: '40px 0',
  },
  filterBar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '32px',
  },
  filterHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  filterTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  categoryPills: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    overflowX: 'auto',
    paddingBottom: '8px',
    scrollbarWidth: 'none', // Firefox
    msOverflowStyle: 'none',  // IE 10+
    '::-webkit-scrollbar': {
      display: 'none' // Chrome/Safari
    }
  },
  pillBtn: {
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    border: '1px solid',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '24px',
  },
  errorContainer: {
    padding: '30px',
    borderRadius: 'var(--border-radius)',
    textAlign: 'center',
    border: '1px solid var(--danger)',
    maxWidth: '500px',
    margin: '40px auto',
  },
  errorText: {
    color: 'var(--danger)',
    fontWeight: '500',
  }
};

export default ProductGrid;
