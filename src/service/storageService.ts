import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Product } from '../types/product';


const STORAGE_KEYS = {
    PRODUCTS: '@products',
    CART: '@cart',
};

export const storageService = {
    // Products
    async saveProducts(products: Product[]): Promise<void> {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
        } catch (error) {
            console.error('Error saving products:', error);
        }
    },

    async getProducts(): Promise<Product[] | null> {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEYS.PRODUCTS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting products:', error);
            return null;
        }
    },

    // Cart
    async saveCart(cart: CartItem[]): Promise<void> {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    },

    async getCart(): Promise<CartItem[] | null> {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEYS.CART);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting cart:', error);
            return null;
        }
    },
};

