import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export const Hero = ({ onCtaClick }) => {
  return (
    <header style={styles.hero}>
      {/* Decorative gradient glowing circles in background */}
      <div style={styles.glow1} />
      <div style={styles.glow2} />

      <div style={styles.container} className="main-container">
        <div style={styles.content}>
          {/* Tagline Badge */}
          <div style={styles.badge} className="badge-accent glass">
            <Sparkles size={12} />
            <span>Next-Gen E-Commerce MVP</span>
          </div>

          <h1 style={styles.title}>
            Smart Shopping.<br />
            <span style={styles.gradientText}>Intelligent Budgeting.</span>
          </h1>

          <p style={styles.subtitle}>
            Experience SmartCart AI—the first shopping catalog that monitors your budget, tracks category concentration, logs activity in real-time, and calculates your Shopping Health Score.
          </p>

          <div style={styles.btnGroup}>
            <button 
              onClick={onCtaClick} 
              style={styles.primaryBtn}
              className="hover-lift"
            >
              Start Shopping
              <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </button>
            <a 
              href="#dashboard-insights" 
              style={styles.secondaryBtn}
              className="glass hover-lift"
            >
              <TrendingUp size={16} style={{ marginRight: '6px' }} />
              View Dashboard
            </a>
          </div>

          {/* Value Props Row */}
          <div style={styles.valueProps}>
            <div style={styles.propItem}>
              <ShieldCheck size={16} className="text-success" />
              <span>Real-Time Budget Warnings</span>
            </div>
            <div style={styles.propDivider} />
            <div style={styles.propItem}>
              <ShoppingBag size={16} className="text-accent" />
              <span>Fake Store API Catalogue</span>
            </div>
          </div>
        </div>

        {/* Floating Interactive Widget Graphic */}
        <div style={styles.graphicArea}>
          <div style={styles.glassCard} className="glass">
            <div style={styles.cardHeader}>
              <div style={styles.dotRed} />
              <div style={styles.dotYellow} />
              <div style={styles.dotGreen} />
              <span style={styles.cardHeaderTitle}>Live Intelligence Engine</span>
            </div>
            <div style={styles.cardContent}>
              <div style={styles.insightRow}>
                <div style={styles.insightLabel}>Health Score</div>
                <div style={styles.insightVal} className="text-success">98%</div>
              </div>
              <div style={styles.barContainer}>
                <div style={styles.barFillSuccess} />
              </div>

              <div style={styles.insightRow}>
                <div style={styles.insightLabel}>Budget Cap</div>
                <div style={styles.insightVal}>$500.00</div>
              </div>
              <div style={styles.barContainer}>
                <div style={styles.barFillNormal} />
              </div>

              <div style={{ ...styles.insightRow, marginTop: '12px' }}>
                <div style={styles.avatarGroup}>
                  <div style={{ ...styles.avatar, backgroundColor: 'var(--accent)' }}>C</div>
                  <div style={{ ...styles.avatar, backgroundColor: '#a855f7' }}>A</div>
                  <div style={{ ...styles.avatar, backgroundColor: '#fb923c' }}>I</div>
                </div>
                <span style={styles.cardMeta}>Smart recommendations active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const styles = {
  hero: {
    position: 'relative',
    padding: '80px 0 60px 0',
    overflow: 'hidden',
    borderBottom: '1px solid var(--border-color)',
  },
  glow1: {
    position: 'absolute',
    top: '-10%',
    left: '5%',
    width: '400px',
    height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0) 70%)',
    zIndex: -1,
  },
  glow2: {
    position: 'absolute',
    bottom: '-10%',
    right: '5%',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, rgba(168, 85, 247, 0) 70%)',
    zIndex: -1,
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    alignItems: 'center',
    gap: '40px',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  badge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginBottom: '20px',
  },
  title: {
    fontSize: '3.25rem',
    fontWeight: '800',
    lineHeight: '1.1',
    letterSpacing: '-0.03em',
    color: 'var(--text-primary)',
    marginBottom: '20px',
  },
  gradientText: {
    background: 'linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    maxWidth: '580px',
    marginBottom: '32px',
  },
  btnGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    marginBottom: '36px',
  },
  primaryBtn: {
    background: 'var(--accent)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 28px',
    fontSize: '0.95rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(99, 102, 241, 0.3)',
  },
  secondaryBtn: {
    color: 'var(--text-primary)',
    borderRadius: '12px',
    padding: '14px 28px',
    fontSize: '0.95rem',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  valueProps: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
    fontWeight: '500',
  },
  propItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  propDivider: {
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    backgroundColor: 'var(--border-color)',
  },
  graphicArea: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassCard: {
    width: '320px',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: 'var(--card-shadow)',
    border: '1px solid var(--glass-border)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '16px',
    borderBottom: '1px solid var(--glass-border)',
    paddingBottom: '10px',
  },
  dotRed: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' },
  dotYellow: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' },
  dotGreen: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' },
  cardHeaderTitle: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    marginLeft: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  insightRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  insightLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  insightVal: {
    fontSize: '0.9rem',
    fontWeight: '700',
  },
  barContainer: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    backgroundColor: 'var(--bg-secondary)',
    overflow: 'hidden',
  },
  barFillSuccess: {
    width: '98%',
    height: '100%',
    backgroundColor: 'var(--success)',
    borderRadius: '3px',
  },
  barFillNormal: {
    width: '38%',
    height: '100%',
    backgroundColor: 'var(--accent)',
    borderRadius: '3px',
  },
  avatarGroup: {
    display: 'flex',
    alignItems: 'center',
  },
  avatar: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.65rem',
    fontWeight: '700',
    border: '1.5px solid var(--bg-card)',
    marginRight: '-6px',
  },
  cardMeta: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
  },
};

// Responsiveness falls back via standard CSS media queries or CSS flex properties
export default Hero;
