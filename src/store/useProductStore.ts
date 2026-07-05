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
  error: string | null;
  sortBy: string;
  order: 'asc' | 'desc';
  selectedCategory: string;
  currentPage: number;
  totalProducts: number;
  
  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string | number) => Promise<void>;
  setSorting: (sortField: string) => void;
  setCategory: (category: string) => void;
  setCurrentPage: (page: number) => void;
  addToCart: (product: Product, quantity: number) => void;
  updateCartQuantity: (productId: number, delta: number) => void;
  removeFromCart: (productId: number) => void;
  toggleCart: () => void;
  clearError: () => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  currentProduct: null,
  cart: JSON.parse(localStorage.getItem('techstore_cart') || '[]'),
  isCartOpen: false,
  loading: false,
  error: null,
  sortBy: '',
  order: 'asc',
  selectedCategory: 'all',
  currentPage: 1,
  totalProducts: 0,

fetchProducts: async () => {
    set({ loading: true, error: null });
    const { currentPage, selectedCategory, sortBy } = get();
    
    const limit = 12; 
    const skip = (currentPage - 1) * limit;

    try {
      const baseUrl = selectedCategory === 'all' 
        ? 'https://dummyjson.com/products' 
        : `https://dummyjson.com/products/category/${selectedCategory}`;
const finalUrl = `${baseUrl}?limit=${limit}&skip=${skip}${sortBy ? `&sortBy=${sortBy}&order=${get().order}` : ''}`;

      const response = await axios.get(finalUrl);
      
      set({ 
        products: response.data.products, 
        totalProducts: response.data.total, 
        loading: false 
      });
    } catch (err) {
      set({ loading: false, error: 'Ошибка загрузки' });
    }
},

  fetchProductById: async (id) => {
    set({ loading: true, currentProduct: null, error: null });
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      set({ currentProduct: res.data, loading: false });
    } catch (err) {
      set({ loading: false, error: 'Ошибка загрузки товара.' });
    }
  },

  setSorting: (sortField) => {
    let order: 'asc' | 'desc' = 'asc';
    if (sortField === 'price-high' || sortField === 'stock-high') {
      order = 'desc';
    }
    const cleanSortBy = sortField.replace('-high', '').replace('-low', '');
    set({ sortBy: cleanSortBy, order, currentPage: 1 });
    get().fetchProducts();
  },

  setCategory: (selectedCategory) => {
    set({ selectedCategory, currentPage: 1 });
    get().fetchProducts();
  },

  setCurrentPage: (currentPage) => {
    set({ currentPage });
    get().fetchProducts();
  },

  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  clearError: () => set({ error: null }),

  addToCart: (product, quantity) => set((state) => {
    const existing = state.cart.find(item => item.product.id === product.id);
    const updatedCart = existing 
      ? state.cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...state.cart, { product, quantity }];
    localStorage.setItem('techstore_cart', JSON.stringify(updatedCart));
    return { cart: updatedCart };
  }),

  updateCartQuantity: (productId, delta) => set((state) => {
    const updatedCart = state.cart.map(item => 
      item.product.id === productId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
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