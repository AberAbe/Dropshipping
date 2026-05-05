import { useState, useEffect } from 'react';

export const useCart = () => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (tierId, tierName, productName, price, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.tierId === tierId);
      if (existing) {
        return prev.map(item =>
          item.tierId === tierId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { tierId, tierName, productName, price, quantity }];
    });
  };

  const removeFromCart = (tierId) => {
    setCart(prev => prev.filter(item => item.tierId !== tierId));
  };

  const updateQuantity = (tierId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(tierId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.tierId === tierId ? { ...item, quantity } : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return { cart, addToCart, removeFromCart, updateQuantity, total };
};
