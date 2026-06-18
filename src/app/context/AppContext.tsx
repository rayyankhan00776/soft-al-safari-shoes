import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string | number;
  name: string;
  nameAr?: string;
  price: number;
  image: string;
  metadata?: string;
  metadataAr?: string;
}

interface AppContextType {
  isRtl: boolean;
  isDark: boolean;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string | number) => void;
  cartTotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  favorites: (string | number)[];
  toggleFavorite: (id: string | number) => void;

  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  isLoginOpen: boolean;
  setLoginOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isRtl, setIsRtl] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<(string | number)[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isLoginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [isRtl]);

  const toggleLanguage = () => setIsRtl(!isRtl);
  const toggleTheme = () => setIsDark(!isDark);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
    setCartOpen(true);
  };

  const removeFromCart = (id: string | number) => {
    setCart((prev) => {
      const index = prev.findIndex(item => item.id === id);
      if (index !== -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const toggleFavorite = (id: string | number) => {
    setFavorites((prev) => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <AppContext.Provider value={{
      isRtl, isDark, toggleLanguage, toggleTheme,
      cart, addToCart, removeFromCart, cartTotal, isCartOpen, setCartOpen,
      favorites, toggleFavorite,
      isSearchOpen, setSearchOpen,
      isLoginOpen, setLoginOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
