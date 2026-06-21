import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Settings2, 
  Heart, 
  Activity,
  Plus,
  Trash2,
  Sliders,
  CheckCircle2,
  AlertOctagon,
  FileSpreadsheet
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis 
} from 'recharts';

export const AnalyticsDashboard = () => {
  const {
    cart,
    cartTotal,
    budgetLimit,
    updateBudgetLimit,
    healthScoreDetails,
    advisorData,
    categorySpending,
    activityLog
  } = useContext(ShopContext);

  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(budgetLimit.toString());

  const handleBudgetSubmit = (e) => {
    e.preventDefault();
    updateBudgetLimit(tempBudget);
    setIsEditingBudget(false);
  };

  const isOverBudget = cartTotal > budgetLimit;
  const utilization = advisorData.utilizationPct;

  // Custom Colors for Recharts Pie
  const COLORS = ['#6366f1', '#a855f7', '#fb923c', '#ec4899', '#14b8a6', '#f59e0b'];

  // Data for Budget Chart
  const budgetChartData = [
    { name: 'Spent', value: Math.min(cartTotal, budgetLimit) },
    { name: 'Remaining', value: Math.max(0, budgetLimit - cartTotal) }
  ];

  // Render Activity Log Icons
  const getActivityIcon = (type) => {
    switch (type) {
      case 'cart':
        return <ShoppingBag size={14} className="text-accent" />;
      case 'wishlist':
        return <Heart size={14} className="text-danger" fill="var(--danger)" />;
      case 'budget':
        return <Settings2 size={14} className="text-warning" />;
      case 'system':
      default:
        return <Activity size={14} className="text-success" />;
    }
  };

  return (
    <section id="dashboard-insights" style={styles.dashboard}>
      <div style={styles.sectionHeader}>
        <TrendingUp size={24} className="text-accent" />
        <h2 style={styles.sectionTitle}>Smart Intelligence Dashboard</h2>
      </div>

      {/* Grid of Key Performance Metric Cards */}
      <div style={styles.metricsGrid}>
        {/* Metric 1: Spent / Budget */}
        <div style={styles.metricCard} className="glass">
          <div style={styles.metricHeader}>
            <span style={styles.metricLabel}>Total Cart Investment</span>
            <DollarSign size={20} className="text-accent" />
          </div>
          <span style={styles.metricValue}>{formatCurrency(cartTotal)}</span>
          <div style={styles.metricFooter}>
            <span style={styles.metricSubtext}>
              of {formatCurrency(budgetLimit)} cap limit
            </span>
          </div>
        </div>

        {/* Metric 2: Total Items */}
        <div style={styles.metricCard} className="glass">
          <div style={styles.metricHeader}>
            <span style={styles.metricLabel}>Items Counted</span>
            <ShoppingBag size={20} className="text-success" />
          </div>
          <span style={styles.metricValue}>
            {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
          <div style={styles.metricFooter}>
            <span style={styles.metricSubtext}>
              across {new Set(cart.map(i => i.category)).size} categories
            </span>
          </div>
        </div>

        {/* Metric 3: Budget Set Controls */}
        <div style={styles.metricCard} className="glass">
          <div style={styles.metricHeader}>
            <span style={styles.metricLabel}>Budget Threshold</span>
            <Sliders size={20} className="text-warning" />
          </div>
          {isEditingBudget ? (
            <form onSubmit={handleBudgetSubmit} style={styles.budgetForm}>
              <input
                type="number"
                value={tempBudget}
                onChange={(e) => setTempBudget(e.target.value)}
                style={styles.budgetInput}
                autoFocus
                min="0"
                step="0.01"
              />
              <button type="submit" style={styles.saveBtn}>Save</button>
            </form>
          ) : (
            <div style={styles.budgetDisplay}>
              <span style={styles.metricValue}>{formatCurrency(budgetLimit)}</span>
              <button 
                onClick={() => {
                  setTempBudget(budgetLimit.toString());
                  setIsEditingBudget(true);
                }}
                style={styles.editBtn}
              >
                Change
              </button>
            </div>
          )}
          <div style={styles.metricFooter}>
            <span style={{ 
              ...styles.metricSubtext,
              color: isOverBudget ? 'var(--danger)' : 'var(--text-secondary)'
            }}>
              {isOverBudget ? 'Cap exceeded!' : `${100 - utilization}% buffer remaining`}
            </span>
          </div>
        </div>
      </div>

      {/* Main Insights Dashboard Layout Grid */}
      <div style={styles.dashboardGrid}>
        {/* Left Side: Charts & Financial Health */}
        <div style={styles.mainInsightsCol}>
          {/* Shopping Health Advisor Card */}
          <div style={styles.healthCard} className="glass">
            <div style={styles.healthLayout}>
              {/* Score Gauge */}
              <div style={styles.scoreContainer}>
                <div style={{
                  ...styles.scoreBadge,
                  borderColor: healthScoreDetails.risk === 'Low' 
                    ? 'var(--success)' 
                    : healthScoreDetails.risk === 'Medium' 
                      ? 'var(--warning)' 
                      : 'var(--danger)'
                }}>
                  <span style={styles.scoreNum}>{healthScoreDetails.score}</span>
                  <span style={styles.scoreMax}>/ 100</span>
                </div>
                <span style={{
                  ...styles.riskBadge,
                  backgroundColor: healthScoreDetails.risk === 'Low'
                    ? 'rgba(16, 185, 129, 0.15)'
                    : healthScoreDetails.risk === 'Medium'
                      ? 'rgba(245, 158, 11, 0.15)'
                      : 'rgba(239, 68, 68, 0.15)',
                  color: healthScoreDetails.risk === 'Low'
                    ? 'var(--success)'
                    : healthScoreDetails.risk === 'Medium'
                      ? 'var(--warning)'
                      : 'var(--danger)'
                }} className="badge">
                  {healthScoreDetails.risk} Risk Profile
                </span>
              </div>

              {/* Insights Text */}
              <div style={styles.insightContent}>
                <h4 style={styles.insightTitle}>Financial Health Analysis</h4>
                <p style={styles.insightDesc}>{healthScoreDetails.insight}</p>
                
                <div style={styles.adviceList}>
                  {advisorData.advice.map((adviceText, index) => (
                    <div key={index} style={styles.adviceItem}>
                      {isOverBudget ? (
                        <AlertOctagon size={14} className="text-danger" style={{ flexShrink: 0, marginTop: '2px' }} />
                      ) : (
                        <CheckCircle2 size={14} className="text-success" style={{ flexShrink: 0, marginTop: '2px' }} />
                      )}
                      <span style={styles.adviceText}>{adviceText}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Container */}
          <div style={styles.chartsCard} className="glass">
            <h4 style={styles.chartCardTitle}>Investment Breakdown</h4>
            
            {cart.length === 0 ? (
              <div style={styles.emptyCharts}>
                <FileSpreadsheet size={32} className="text-secondary" style={{ marginBottom: '8px' }} />
                <span>Fill your cart to display interactive analytics.</span>
              </div>
            ) : (
              <div style={styles.chartsFlex}>
                {/* Chart 1: Category Distribution */}
                <div style={styles.chartWidget}>
                  <h5 style={styles.chartTitle}>Category Spending</h5>
                  <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={categorySpending}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {categorySpending.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => formatCurrency(value)} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Custom Legend */}
                  <div style={styles.customLegend}>
                    {categorySpending.map((entry, index) => (
                      <div key={entry.name} style={styles.legendItem}>
                        <div style={{ ...styles.legendDot, backgroundColor: COLORS[index % COLORS.length] }} />
                        <span style={styles.legendName}>{entry.name}</span>
                        <span style={styles.legendVal}>{formatCurrency(entry.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chart 2: Budget Utilization Bar */}
                <div style={styles.chartWidget}>
                  <h5 style={styles.chartTitle}>Budget vs. Spending</h5>
                  <div style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={budgetChartData}
                          cx="50%"
                          cy="50%"
                          startAngle={180}
                          endAngle={0}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          <Cell fill="var(--accent)" />
                          <Cell fill="var(--bg-secondary)" />
                        </Pie>
                        <Tooltip formatter={(value) => formatCurrency(value)} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={styles.budgetGaugeCenter}>
                    <span style={styles.gaugeVal}>{utilization}%</span>
                    <span style={styles.gaugeSub}>utilized</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Activity Timeline */}
        <div style={styles.sidebarCol}>
          <div style={styles.timelineCard} className="glass">
            <h4 style={styles.timelineTitle}>Session Timeline</h4>
            <div style={styles.timelineList}>
              {activityLog.map((log) => (
                <div key={log.id} style={styles.timelineItem}>
                  <div style={styles.timelineLine} />
                  <div style={styles.timelineIconWrapper} className="glass">
                    {getActivityIcon(log.type)}
                  </div>
                  <div style={styles.timelineContent}>
                    <p style={styles.timelineText}>{log.text}</p>
                    <span style={styles.timelineTime}>{formatDate(log.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  dashboard: {
    padding: '40px 0',
    borderTop: '1px solid var(--border-color)',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    marginBottom: '24px',
  },
  metricCard: {
    borderRadius: 'var(--border-radius)',
    padding: '24px',
    border: '1px solid var(--glass-border)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  metricHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '4px',
  },
  metricLabel: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  metricValue: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  metricFooter: {
    marginTop: '4px',
  },
  metricSubtext: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  budgetForm: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    height: '42px',
  },
  budgetInput: {
    width: '120px',
    height: '34px',
    borderRadius: '6px',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    padding: '0 8px',
    fontSize: '1.1rem',
    fontWeight: '700',
  },
  saveBtn: {
    background: 'var(--accent)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '6px 12px',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  budgetDisplay: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '10px',
  },
  editBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--accent)',
    fontSize: '0.75rem',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  dashboardGrid: {
    display: 'grid',
    gridTemplateColumns: '1.7fr 1fr',
    gap: '24px',
  },
  mainInsightsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sidebarCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  healthCard: {
    borderRadius: 'var(--border-radius)',
    padding: '24px',
    border: '1px solid var(--glass-border)',
  },
  healthLayout: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
  },
  scoreContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  scoreBadge: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    border: '6px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  scoreNum: {
    fontSize: '1.8rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1',
  },
  scoreMax: {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
  },
  riskBadge: {
    fontSize: '0.7rem',
    fontWeight: '700',
    padding: '4px 10px',
  },
  insightContent: {
    flex: '1 1 300px',
  },
  insightTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  insightDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    marginBottom: '12px',
  },
  adviceList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  adviceItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
  },
  adviceText: {
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  chartsCard: {
    borderRadius: 'var(--border-radius)',
    padding: '24px',
    border: '1px solid var(--glass-border)',
  },
  chartCardTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '16px',
  },
  chartsFlex: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  },
  chartWidget: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
  },
  chartTitle: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  emptyCharts: {
    height: '240px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
    textAlign: 'center',
  },
  customLegend: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginTop: '12px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  legendDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    marginRight: '8px',
    flexShrink: 0,
  },
  legendName: {
    color: 'var(--text-secondary)',
    flexGrow: 1,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    marginRight: '8px',
  },
  legendVal: {
    color: 'var(--text-primary)',
    fontWeight: '700',
  },
  budgetGaugeCenter: {
    position: 'absolute',
    top: '110px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  gaugeVal: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1',
  },
  gaugeSub: {
    fontSize: '0.65rem',
    color: 'var(--text-secondary)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  timelineCard: {
    borderRadius: 'var(--border-radius)',
    padding: '24px',
    border: '1px solid var(--glass-border)',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  timelineTitle: {
    fontSize: '1.05rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '16px',
  },
  timelineList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    overflowY: 'auto',
    maxHeight: '440px',
    paddingRight: '6px',
  },
  timelineItem: {
    display: 'flex',
    gap: '12px',
    position: 'relative',
  },
  timelineLine: {
    position: 'absolute',
    top: '20px',
    left: '12px',
    bottom: '-16px',
    width: '1px',
    backgroundColor: 'var(--border-color)',
    zIndex: 1,
  },
  timelineIconWrapper: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--glass-border)',
    background: 'var(--bg-card)',
    zIndex: 2,
    flexShrink: 0,
  },
  timelineContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  timelineText: {
    fontSize: '0.8rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
    lineHeight: '1.3',
  },
  timelineTime: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
  }
};

// Responsiveness handled automatically using CSS media selectors (grid breakpoints)
export default AnalyticsDashboard;
