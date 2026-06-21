import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, Plus, Minus, Trash2, AlertTriangle, FileText, Sparkles } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { EmptyState } from './EmptyState';
import { jsPDF } from 'jspdf';

export const CartDrawer = ({ isOpen, onClose }) => {
  const { 
    cart, 
    cartTotal, 
    budgetLimit, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    healthScoreDetails,
    advisorData
  } = useContext(ShopContext);

  const isOverBudget = cartTotal > budgetLimit;
  const utilization = advisorData.utilizationPct;

  // PDF Export function
  const handleExportPDF = () => {
    const doc = new jsPDF();
    const today = new Date().toLocaleString();

    // Set Document Fonts and Styles
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(99, 102, 241); // indigo primary color
    doc.text("SmartCart AI", 20, 25);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139); // slate gray
    doc.text("FINANCIAL SHOPPING INSIGHT REPORT", 20, 31);
    doc.text(`Generated: ${today}`, 130, 25);

    // Decorative Line
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 35, 190, 35);

    // Metrics Overview Box
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(20, 40, 170, 45, 3, 3, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42); // slate 900
    doc.text("Financial Health Overview", 25, 48);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Spending Limit:  ${formatCurrency(budgetLimit)}`, 25, 56);
    doc.text(`Total Spend:     ${formatCurrency(cartTotal)}`, 25, 62);
    
    // Alert text coloring in PDF
    if (isOverBudget) {
      doc.setTextColor(220, 38, 38); // red
      doc.text(`Utilization:     ${utilization}% (OVER BUDGET by ${formatCurrency(cartTotal - budgetLimit)})`, 25, 68);
    } else {
      doc.setTextColor(5, 150, 105); // green
      doc.text(`Utilization:     ${utilization}% (Within Limits - ${formatCurrency(budgetLimit - cartTotal)} left)`, 25, 68);
    }

    doc.setTextColor(15, 23, 42);
    doc.text(`Shopping Health Score: ${healthScoreDetails.score}/100  (Risk Level: ${healthScoreDetails.risk})`, 25, 74);
    
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`Advisor Insight: ${healthScoreDetails.insight}`, 25, 80);

    // Cart Items Table
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text("Shopping Cart Manifest", 20, 95);

    doc.setFontSize(10);
    doc.setTextColor(71, 85, 105);
    doc.text("Product Item Description", 20, 103);
    doc.text("Qty", 125, 103);
    doc.text("Unit Price", 145, 103);
    doc.text("Total", 170, 103);
    
    doc.line(20, 105, 190, 105);

    let yPosition = 112;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);

    cart.forEach((item, index) => {
      // Handle text overflow for long titles
      const cleanTitle = item.title.length > 45 ? `${item.title.substring(0, 42)}...` : item.title;
      doc.text(cleanTitle, 20, yPosition);
      doc.text(item.quantity.toString(), 127, yPosition);
      doc.text(formatCurrency(item.price), 145, yPosition);
      doc.text(formatCurrency(item.price * item.quantity), 170, yPosition);
      
      yPosition += 8;

      // Add a page break if table exceeds size
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 25;
      }
    });

    // Summary Footer
    doc.line(20, yPosition + 2, 190, yPosition + 2);
    doc.setFont("helvetica", "bold");
    doc.text("Grand Total", 20, yPosition + 10);
    doc.text(formatCurrency(cartTotal), 170, yPosition + 10);

    // Signature/Branding footer
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("SmartCart AI financial advisor engine compiles this data based on your live session. Save money, shop smart.", 20, 285);

    doc.save(`SmartCart-AI-Report-${Date.now()}.pdf`);
  };

  return (
    <>
      {/* Overlay Background */}
      <div 
        className={`drawer-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose} 
      />

      {/* Drawer content sliding container */}
      <aside className={`drawer-content ${isOpen ? 'active' : ''}`}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerTitleGroup}>
            <h3 style={styles.headerTitle}>Your Cart</h3>
            <span className="badge badge-accent glass" style={{ marginLeft: '8px' }}>
              {cart.length} items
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
          {/* Overbudget Banner */}
          {cart.length > 0 && isOverBudget && (
            <div style={styles.alertBanner} className="badge-danger">
              <AlertTriangle size={18} style={{ marginRight: '8px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.85rem' }}>Budget Cap Exceeded!</strong>
                <span style={{ fontSize: '0.75rem' }}>You are spending {formatCurrency(cartTotal - budgetLimit)} over your set budget of {formatCurrency(budgetLimit)}.</span>
              </div>
            </div>
          )}

          {cart.length === 0 ? (
            <EmptyState type="cart" onAction={onClose} />
          ) : (
            <div style={styles.itemList}>
              {cart.map(item => (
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
                    {/* Steppers */}
                    <div style={styles.steppers}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                        style={styles.stepperBtn}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={styles.qtyText}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                        style={styles.stepperBtn}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    {/* Delete */}
                    <button 
                      onClick={() => removeFromCart(item.id)} 
                      style={styles.deleteBtn}
                      title="Remove product"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Panel */}
        {cart.length > 0 && (
          <div style={styles.footer} className="glass">
            {/* Budget Utilization bar */}
            <div style={styles.utilizationRow}>
              <div style={styles.utilizationHeader}>
                <span style={styles.utilLabel}>Budget Utilization</span>
                <span style={{ 
                  ...styles.utilVal, 
                  color: isOverBudget ? 'var(--danger)' : 'var(--success)' 
                }}>
                  {utilization}%
                </span>
              </div>
              <div style={styles.barTrack}>
                <div style={{ 
                  ...styles.barFill, 
                  width: `${utilization}%`,
                  backgroundColor: isOverBudget ? 'var(--danger)' : 'var(--accent)'
                }} />
              </div>
            </div>

            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Cart Subtotal:</span>
              <span style={styles.totalValue}>{formatCurrency(cartTotal)}</span>
            </div>

            <div style={styles.actionGrid}>
              <button 
                onClick={handleExportPDF} 
                style={styles.pdfBtn}
                className="hover-lift glass"
              >
                <FileText size={16} style={{ marginRight: '6px' }} />
                Export Report
              </button>
              <button 
                onClick={() => {
                  if (window.confirm("Are you sure you want to clear your shopping cart?")) {
                    clearCart();
                  }
                }} 
                style={styles.clearBtn}
                className="hover-lift"
              >
                Clear Cart
              </button>
            </div>

            <button 
              onClick={() => alert(`Simulating Secure Checkout for ${formatCurrency(cartTotal)}. Thank you for using SmartCart AI!`)} 
              style={{
                ...styles.checkoutBtn,
                background: isOverBudget ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 'linear-gradient(135deg, var(--accent) 0%, #a855f7 100%)'
              }}
              className="hover-lift"
            >
              <Sparkles size={16} style={{ marginRight: '8px' }} />
              Proceed to Checkout
            </button>
          </div>
        )}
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
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  alertBanner: {
    padding: '12px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'flex-start',
    lineHeight: '1.4',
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
  steppers: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    overflow: 'hidden',
    background: 'var(--bg-secondary)',
  },
  stepperBtn: {
    width: '24px',
    height: '24px',
    border: 'none',
    background: 'none',
    color: 'var(--text-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: 'var(--border-color)',
    }
  },
  qtyText: {
    fontSize: '0.8rem',
    fontWeight: '600',
    width: '24px',
    textAlign: 'center',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    ':hover': {
      color: 'var(--danger)',
    }
  },
  footer: {
    padding: '24px',
    borderTop: '1px solid var(--glass-border)',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    background: 'var(--bg-card)',
  },
  utilizationRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  utilizationHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  utilLabel: {
    color: 'var(--text-secondary)',
  },
  utilVal: {
    fontWeight: '700',
  },
  barTrack: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--bg-secondary)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTop: '1px solid var(--border-color)',
    paddingTop: '12px',
  },
  totalLabel: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
  },
  totalValue: {
    fontSize: '1.3rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  actionGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '12px',
  },
  pdfBtn: {
    height: '38px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    color: 'var(--text-primary)',
    fontSize: '0.8rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  clearBtn: {
    height: '38px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  checkoutBtn: {
    height: '44px',
    border: 'none',
    color: '#ffffff',
    borderRadius: '10px',
    fontSize: '0.9rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(99,102,241,0.25)',
  }
};

export default CartDrawer;
