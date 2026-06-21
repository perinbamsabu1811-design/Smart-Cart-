import React, { createContext, useState, useEffect, useMemo } from 'react';
import { fetchProducts } from '../services/api';
import { calculateHealthScore } from '../utils/helpers';

export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  // 1. Initial State from Local Storage
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('shop_cart_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('shop_wishlist_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [budgetLimit, setBudgetLimit] = useState(() => {
    const saved = localStorage.getItem('shop_budget_limit');
    return saved ? parseFloat(saved) : 500;
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('shop_theme_preference');
    return saved ? saved : 'dark';
  });

  const [activityLog, setActivityLog] = useState(() => {
    const saved = localStorage.getItem('shop_activity_log');
    return saved ? JSON.parse(saved) : [
      {
        id: 'init',
        type: 'system',
        text: 'SmartCart AI session initialized.',
        timestamp: new Date().toISOString()
      }
    ];
  });

  // 2. Product and Filter State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 3. Sync to Local Storage
  useEffect(() => {
    localStorage.setItem('shop_cart_data', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shop_wishlist_data', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('shop_budget_limit', budgetLimit.toString());
  }, [budgetLimit]);

  useEffect(() => {
    localStorage.setItem('shop_theme_preference', theme);
    // Apply HTML class for dark mode
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('shop_activity_log', JSON.stringify(activityLog));
  }, [activityLog]);

  // 4. Fetch Products on Mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch product catalog. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  // 5. Activity Log Helper
  const logActivity = (type, text) => {
    const newEntry = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      text,
      timestamp: new Date().toISOString()
    };
    setActivityLog(prev => [newEntry, ...prev.slice(0, 49)]); // Keep last 50 activities
  };

  // 6. Shopping Actions
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        logActivity('cart', `Increased quantity of "${product.title}" in cart.`);
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      logActivity('cart', `Added "${product.title}" to cart.`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
      logActivity('cart', `Removed "${item.title}" from cart.`);
      setCart(prevCart => prevCart.filter(i => i.id !== productId));
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const item = cart.find(i => i.id === productId);
    if (item) {
      logActivity('cart', `Updated "${item.title}" quantity to ${quantity}.`);
      setCart(prevCart =>
        prevCart.map(i => i.id === productId ? { ...i, quantity } : i)
      );
    }
  };

  const clearCart = () => {
    setCart([]);
    logActivity('cart', 'Cleared all items from cart.');
  };

  const toggleWishlist = (product) => {
    setWishlist(prevWishlist => {
      const exists = prevWishlist.some(item => item.id === product.id);
      if (exists) {
        logActivity('wishlist', `Removed "${product.title}" from wishlist.`);
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        logActivity('wishlist', `Added "${product.title}" to wishlist.`);
        return [...prevWishlist, product];
      }
    });
  };

  const updateBudgetLimit = (limit) => {
    const parsed = Math.max(0, parseFloat(limit) || 0);
    setBudgetLimit(parsed);
    logActivity('budget', `Updated budget spending limit to $${parsed.toFixed(2)}.`);
  };

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      logActivity('system', `Switched theme preference to ${next} mode.`);
      return next;
    });
  };

  // 7. Computed Metrics
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const healthScoreDetails = useMemo(() => {
    return calculateHealthScore(cart, wishlist, budgetLimit);
  }, [cart, wishlist, budgetLimit]);

  // Category Spending breakdown (for Recharts)
  const categorySpending = useMemo(() => {
    const breakdown = {};
    cart.forEach(item => {
      const cat = item.category || 'uncategorized';
      breakdown[cat] = (breakdown[cat] || 0) + item.price * item.quantity;
    });
    return Object.entries(breakdown).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: Math.round(value * 100) / 100
    }));
  }, [cart]);

  // Smart Advisor Insights
  const advisorData = useMemo(() => {
    const details = calculateHealthScore(cart, wishlist, budgetLimit);
    
    // Calculate category concentration
    const categories = cart.map(i => i.category);
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const catCounts = {};
    categories.forEach(cat => {
      catCounts[cat] = (catCounts[cat] || 0) + 1;
    });
    
    let maxConcPct = 0;
    let topCat = '';
    Object.entries(catCounts).forEach(([cat, count]) => {
      const pct = (count / cart.length) * 100;
      if (pct > maxConcPct) {
        maxConcPct = pct;
        topCat = cat;
      }
    });

    const isOverBudget = cartTotal > budgetLimit;
    const isCloseToBudget = cartTotal > budgetLimit * 0.8 && !isOverBudget;
    
    let adviceList = [];
    if (isOverBudget) {
      adviceList.push(`You are over budget by $${(cartTotal - budgetLimit).toFixed(2)}. Remove items or save them for later.`);
    } else if (isCloseToBudget) {
      adviceList.push(`Approaching budget threshold (utilization: ${((cartTotal / budgetLimit) * 100).toFixed(0)}%). Plan carefully.`);
    } else if (cart.length > 0) {
      adviceList.push(`Safe spending margin: $${(budgetLimit - cartTotal).toFixed(2)} remaining before budget limit.`);
    }

    if (maxConcPct > 60 && cart.length > 2) {
      adviceList.push(`High category concentration (${maxConcPct.toFixed(0)}% in ${topCat}). Diversify to avoid impulse purchasing.`);
    }

    if (wishlist.length === 0 && cart.length > 0) {
      adviceList.push("Use the Wishlist to buffer items instead of adding directly to the cart; it prevents impulsive checkouts.");
    } else if (wishlist.length > 0 && cart.length > 0) {
      adviceList.push(`Good buffer practice: You have ${wishlist.length} planned items saved in your wishlist.`);
    }

    return {
      score: details.score,
      risk: details.risk,
      insight: details.insight,
      advice: adviceList.length > 0 ? adviceList : ["Your spending and cart composition are fully optimized. Great job!"],
      utilizationPct: budgetLimit > 0 ? Math.min(100, Math.round((cartTotal / budgetLimit) * 100)) : 0
    };
  }, [cart, wishlist, budgetLimit, cartTotal]);

  // 8. Smart Recommendation Engine
  const recommendedProducts = useMemo(() => {
    if (products.length === 0) return [];

    // Analyze cart categories
    const cartCategories = [...new Set(cart.map(item => item.category))];
    const cartProductIds = new Set(cart.map(item => item.id));

    let recommended = [];

    if (cartCategories.length > 0) {
      // Analyze category concentration: find frequency
      const categoryFrequencies = {};
      cart.forEach(item => {
        categoryFrequencies[item.category] = (categoryFrequencies[item.category] || 0) + item.quantity;
      });

      // Sort categories by frequency descending
      const sortedCartCategories = Object.keys(categoryFrequencies).sort(
        (a, b) => categoryFrequencies[b] - categoryFrequencies[a]
      );

      // Select products from these categories that are NOT in the cart
      sortedCartCategories.forEach(category => {
        const catProducts = products
          .filter(p => p.category === category && !cartProductIds.has(p.id))
          .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)); // prioritize highly rated
        
        catProducts.forEach(p => {
          if (recommended.length < 4 && !recommended.some(r => r.id === p.id)) {
            recommended.push({
              ...p,
              reason: `Recommended because you have "${category}" items in your cart.`
            });
          }
        });
      });
    }

    // If still have less than 4 recommendations, backfill with overall top rated products not in the cart
    if (recommended.length < 4) {
      const topRated = products
        .filter(p => !cartProductIds.has(p.id) && !recommended.some(r => r.id === p.id))
        .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));

      topRated.forEach(p => {
        if (recommended.length < 4) {
          recommended.push({
            ...p,
            reason: `Top rated product (${p.rating?.rate || 4.5}★) popular among shoppers.`
          });
        }
      });
    }

    return recommended.slice(0, 4);
  }, [cart, products]);

  return (
    <ShopContext.Provider value={{
      products,
      loading,
      error,
      cart,
      wishlist,
      budgetLimit,
      theme,
      activityLog,
      searchQuery,
      selectedCategory,
      cartTotal,
      cartCount,
      categorySpending,
      healthScoreDetails,
      advisorData,
      recommendedProducts,
      setSearchQuery,
      setSelectedCategory,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      updateBudgetLimit,
      toggleTheme,
      logActivity
    }}>
      {children}
    </ShopContext.Provider>
  );
};
