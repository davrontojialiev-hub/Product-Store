  import { create } from 'zustand';
  import axios from 'axios';

  export interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    stock: number;
    thumbnail: string;
    category: string;
    images: string[];
    brand?: string;
    warrantyInformation?: string;
    shippingInformation?: string;
    returnPolicy?: string;
  }

  interface CartItem {
    product: Product;
    quantity: number;
  }

  interface ProductState {
    products: Product[];
    currentProduct: Product | null;
    cart: CartItem[];
    isCartOpen: boolean;
    loading: boolean;
    error: string | null; // <-- Добавили стейт ошибки
    fetchProducts: () => Promise<void>;
    fetchProductById: (id: string | number) => Promise<void>;
    setSorting: (sort: string) => void;
    setCategory: (category: string) => void;
    addToCart: (product: Product, quantity: number) => void;
    updateCartQuantity: (productId: number, delta: number) => void;
    removeFromCart: (productId: number) => void;
    toggleCart: () => void;
    clearError: () => void; // <-- Функция сброса ошибки
    sortBy: string;
    selectedCategory: string;
  }

  export const useProductStore = create<ProductState>((set, get) => ({
    products: [],
    currentProduct: null,
    
    cart: JSON.parse(localStorage.getItem('techstore_cart') || '[]'),
    isCartOpen: false,
    loading: false,
    error: null,
    sortBy: '',
    selectedCategory: 'all',
  fetchProducts: async () => {
      set({ loading: true, error: null });
      try { 
        const categories = ['smartphones', 'laptops', 'mens-shirts', 'watches', 'mobile-accessories'];
        const requests = categories.map(cat => axios.get(`https://dummyjson.com/products/category/${cat}?limit=20`));
        const responses = await Promise.all(requests);
        const allProducts = responses.flatMap(res => res.data.products);
        
        set({ products: allProducts, loading: false });
      } catch (err) { 
        set({
          loading: false,
          error: 'Не удалось загрузить товары. Пожалуйста, проверьте интернет-соединение или включите VPN.'
        });
      }
    },

    fetchProductById: async (id) => {
      set({ loading: true, currentProduct: null, error: null });
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        set({ currentProduct: res.data, loading: false });
      } catch (err) {
        set({ 
          loading: false, 
          error: 'Не удалось загрузить информацию о товаре. Возможно, сервер временно недоступен.' 
        });
      }
    },

    setSorting: (sortBy) => set({ sortBy }),
    setCategory: (selectedCategory) => set({ selectedCategory }),
    toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
    clearError: () => set({ error: null }),

    addToCart: (product, quantity) => set((state) => {
      const existing = state.cart.find(item => item.product.id === product.id);
      let updatedCart;
      
      if (existing) {
        updatedCart = state.cart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updatedCart = [...state.cart, { product, quantity }];
      }

      localStorage.setItem('techstore_cart', JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

    updateCartQuantity: (productId, delta) => set((state) => {
      const updatedCart = state.cart.map(item => 
        item.product.id === productId 
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      );
      localStorage.setItem('techstore_cart', JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

    removeFromCart: (productId) => set((state) => {
      const updatedCart = state.cart.filter(item => item.product.id !== productId);
      localStorage.setItem('techstore_cart', JSON.stringify(updatedCart));
      return { cart: updatedCart };
    })
  }));