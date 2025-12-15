import { Product } from '../types/product';
import apiClient from './client';

export const productsApi = {
    getAllProducts: async (): Promise<Product[]> => {
        const response = await apiClient.get('/products?limit=30');
        return response.data.products;
    },
};
