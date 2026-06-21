/**
 * Formats a number as USD currency.
 * @param {number} value 
 * @returns {string}
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

/**
 * Calculates the Shopping Health Score (0 - 100).
 * Based on:
 * 1. Budget utilization: Overspending heavily penalizes the score.
 * 2. Cart diversity: Spreading purchases across multiple categories indicates deliberate, non-impulsive buying.
 * 3. Wishlist buffering: Planning purchases in the wishlist rather than moving everything straight to the cart increases the score.
 * 
 * @param {Array} cart - Cart items list [{ id, quantity, price, category, ... }]
 * @param {Array} wishlist - Wishlist items list
 * @param {number} budget - Spending limit
 * @returns {Object} { score, risk, insight }
 */
export const calculateHealthScore = (cart, wishlist, budget) => {
  const totalSpend = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  if (cart.length === 0) {
    return {
      score: 100,
      risk: 'Low',
      insight: 'Your cart is empty. Start shopping consciously by setting a wishlist buffer first!'
    };
  }

  let score = 100;
  
  // 1. Budget Utilization Impact
  const utilization = budget > 0 ? (totalSpend / budget) * 100 : 0;
  if (budget > 0) {
    if (utilization > 100) {
      // Over budget: linear penalty up to -60 points
      const excessPct = utilization - 100;
      score -= Math.min(30 + excessPct * 1.5, 60);
    } else if (utilization > 80) {
      // Near budget (80%-100%): penalty up to -25 points
      score -= (utilization - 80) * 1.25;
    } else if (utilization < 20) {
      // Very safe budget utilisation
      score += 5; // small reward for thrifty shopping
    }
  }

  // 2. Cart Diversity (Variety reduces single-category impulse buy risk)
  const categories = [...new Set(cart.map(item => item.category))];
  const uniqueCategoryCount = categories.length;
  
  if (uniqueCategoryCount === 1) {
    score -= 15; // High concentration penalty
  } else if (uniqueCategoryCount === 2) {
    score -= 5;
  } else if (uniqueCategoryCount >= 3) {
    score += 5; // Diversity reward
  }

  // 3. Wishlist Buffering (Planning purchases in advance)
  const wishlistCount = wishlist.length;
  if (wishlistCount > 0) {
    score += Math.min(wishlistCount * 3, 10); // Reward up to +10 for planning
  } else {
    score -= 5; // Penalty for having no wishlist items (impulsive shopping indicator)
  }

  // Constrain score between 0 and 100
  score = Math.max(0, Math.min(100, Math.round(score)));

  // Risk Level
  let risk = 'Low';
  let insight = '';
  
  if (score >= 80) {
    risk = 'Low';
    if (utilization > 70) {
      insight = 'Excellent balance, though you are approaching your budget limit. Continue monitoring.';
    } else {
      insight = 'Great financial discipline. Your cart is well-diversified, and you have healthy wishlist usage!';
    }
  } else if (score >= 50) {
    risk = 'Medium';
    if (utilization > 100) {
      insight = 'You have exceeded your budget limit! Review your cart and consider moving some items back to your wishlist.';
    } else if (uniqueCategoryCount === 1) {
      insight = 'High category concentration detected. Avoid impulse buying single-category items.';
    } else {
      insight = 'Moderate shopping risk. Consider setting items to your wishlist to budget for them later.';
    }
  } else {
    risk = 'High';
    if (utilization > 120) {
      insight = 'Severe overspending! You are deep into critical budget territory. Immediate cart cleanup recommended.';
    } else {
      insight = 'Unbalanced cart composition. High concentration, low wishlist usage, and high budget utilization.';
    }
  }

  return {
    score,
    risk,
    insight
  };
};

/**
 * Formats a raw API date to a human readable time/date string.
 * @param {string|Date} date 
 * @returns {string}
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
};
