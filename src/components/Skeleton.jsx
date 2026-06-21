import React from 'react';

/**
 * Basic skeleton box.
 */
export const SkeletonBase = ({ className = '', style = {} }) => {
  return (
    <div 
      className={`skeleton ${className}`} 
      style={{
        width: '100%',
        ...style
      }}
    />
  );
};

/**
 * Skeleton Loader for a Product Card.
 */
export const ProductCardSkeleton = () => {
  return (
    <div style={cardStyles.card}>
      <SkeletonBase style={cardStyles.image} />
      <div style={cardStyles.content}>
        <SkeletonBase style={cardStyles.category} />
        <SkeletonBase style={cardStyles.title} />
        <SkeletonBase style={cardStyles.titleSub} />
        <div style={cardStyles.footer}>
          <SkeletonBase style={cardStyles.price} />
          <SkeletonBase style={cardStyles.button} />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton Loader for Dashboard Widget.
 */
export const DashboardSkeleton = () => {
  return (
    <div style={dashStyles.container}>
      {/* 3 Metrics Cards Skeletons */}
      <div style={dashStyles.grid3}>
        {[1, 2, 3].map(i => (
          <div key={i} style={dashStyles.metricCard}>
            <div style={dashStyles.flexBetween}>
              <SkeletonBase style={{ width: '40%', height: '14px' }} />
              <SkeletonBase style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
            </div>
            <SkeletonBase style={{ width: '60%', height: '28px', marginTop: '12px' }} />
            <SkeletonBase style={{ width: '80%', height: '12px', marginTop: '8px' }} />
          </div>
        ))}
      </div>
      
      {/* Chart and Advisor Grid Skeleton */}
      <div style={dashStyles.mainGrid}>
        <div style={dashStyles.chartBox}>
          <SkeletonBase style={{ width: '30%', height: '20px', marginBottom: '20px' }} />
          <SkeletonBase style={{ height: '220px' }} />
        </div>
        <div style={dashStyles.advisorBox}>
          <SkeletonBase style={{ width: '40%', height: '20px', marginBottom: '20px' }} />
          <SkeletonBase style={{ height: '80px', borderRadius: '8px', marginBottom: '12px' }} />
          <SkeletonBase style={{ height: '60px', borderRadius: '8px' }} />
        </div>
      </div>
    </div>
  );
};

// Inline CSS styles for skeletons (keeps styling clean and modular)
const cardStyles = {
  card: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    minHeight: '380px',
  },
  image: {
    height: '220px',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  content: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    gap: '8px',
  },
  category: {
    height: '12px',
    width: '30%',
  },
  title: {
    height: '16px',
    width: '85%',
  },
  titleSub: {
    height: '16px',
    width: '60%',
    marginBottom: '8px',
  },
  footer: {
    marginTop: 'auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
  },
  price: {
    height: '24px',
    width: '35%',
  },
  button: {
    height: '36px',
    width: '40%',
    borderRadius: '8px',
  },
};

const dashStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    padding: '24px 0',
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  metricCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius)',
    padding: '20px',
  },
  flexBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr',
    gap: '24px',
  },
  chartBox: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius)',
    padding: '24px',
  },
  advisorBox: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius)',
    padding: '24px',
  },
};
// Add media query rule support inside component file or let them fallback automatically
