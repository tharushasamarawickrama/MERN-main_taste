import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('main_taste_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
        localStorage.removeItem('main_taste_cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('main_taste_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item to cart
  const addToCart = (menuItem, quantity = 1, customizations = [], specialInstructions = '') => {
    const cartItem = {
      id: `${menuItem._id}_${Date.now()}`,
      menuItem,
      quantity,
      customizations,
      specialInstructions,
      price: menuItem.discountedPrice || menuItem.price,
      addedAt: new Date().toISOString(),
    };

    // Calculate customization price
    const customizationPrice = customizations.reduce((sum, custom) => {
      return sum + (custom.additionalPrice || 0);
    }, 0);

    cartItem.totalPrice = (cartItem.price + customizationPrice) * quantity;

    setCartItems(prev => [...prev, cartItem]);
    toast.success(`${menuItem.name} added to cart`);
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const item = prev.find(item => item.id === itemId);
      if (item) {
        toast.info(`${item.menuItem.name} removed from cart`);
      }
      return prev.filter(item => item.id !== itemId);
    });
  };

  // Update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const customizationPrice = item.customizations.reduce((sum, custom) => {
          return sum + (custom.additionalPrice || 0);
        }, 0);
        
        return {
          ...item,
          quantity: newQuantity,
          totalPrice: (item.price + customizationPrice) * newQuantity,
        };
      }
      return item;
    }));
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    toast.info('Cart cleared');
  };

  // Get cart totals
  const getCartTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
    const tax = subtotal * 0.1; // 10% tax
    const deliveryFee = 0; // Could be dynamic based on order type
    const discount = 0; // Could be applied based on coupons
    const total = subtotal + tax + deliveryFee - discount;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      deliveryFee,
      discount,
      total: Math.round(total * 100) / 100,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    };
  };

  // Check if item is in cart
  const isInCart = (menuItemId) => {
    return cartItems.some(item => item.menuItem._id === menuItemId);
  };

  // Get item quantity in cart
  const getItemQuantity = (menuItemId) => {
    return cartItems
      .filter(item => item.menuItem._id === menuItemId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  // Toggle cart visibility
  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  // Find similar items (for upselling)
  const getSimilarItems = (currentItem) => {
    // This would typically come from an API
    // For now, return items from the same category
    return cartItems
      .filter(item => 
        item.menuItem.category === currentItem.category && 
        item.menuItem._id !== currentItem._id
      )
      .slice(0, 3);
  };

  // Validate cart items (check availability, prices, etc.)
  const validateCart = () => {
    // This would validate against current menu data
    // Check if items are still available, prices haven't changed, etc.
    const issues = [];
    
    cartItems.forEach(item => {
      // Example validations
      if (!item.menuItem.isAvailable) {
        issues.push(`${item.menuItem.name} is no longer available`);
      }
    });

    return {
      isValid: issues.length === 0,
      issues,
    };
  };

  // Get recommended items based on cart contents
  const getRecommendedItems = () => {
    // This would typically come from an AI recommendation service
    // For now, return empty array
    return [];
  };

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotals,
    isInCart,
    getItemQuantity,
    toggleCart,
    setIsCartOpen,
    getSimilarItems,
    validateCart,
    getRecommendedItems,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
