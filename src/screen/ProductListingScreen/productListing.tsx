import { FlatList, StyleSheet, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import Header from '../../components/common/Header';
import CategoryFilter from '../../components/category/CategoryFilter';
import GridProductCard from '../../components/product/GridProductCard';
import ListProductCard from '../../components/product/ListProductCard';
import Loading from '../../components/common/OnLoading';
import ErrorComponent from '../../components/common/OnError';
import { productsApi } from '../../api/productsApi';
import { Product } from '../../types/product';
import AnimatedCartBadge from '../../components/common/AnimatedCartBadge';
import { COLORS } from '../../theme/Colors';

const ProductListing: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<string[]>(['all']);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await productsApi.getAllProducts();
            setProducts(data);

            // Extract unique categories dynamically
            const uniqueCategories = Array.from(new Set(data.map(p => p.category)));
            setCategories(['all', ...uniqueCategories]);
        } catch (err) {
            console.error('Error fetching products:', err);
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Filter products by search and selected category
    const filteredProducts = products.filter(
        item =>
            (selectedCategory === 'all' || item.category === selectedCategory) &&
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <View style={styles.mainContainer}>
                <Loading
                    message="Loading products..."
                    showIcon={true}
                />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.mainContainer}>
                <ErrorComponent
                    title="Unable to Load Products"
                    message={error}
                    onRetry={fetchProducts}
                    retryText="Retry"
                    iconName="cart-outline"
                />
            </View>
        );
    }

    return (
        <View style={styles.mainContainer}>
            <Header
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                viewMode={viewMode}
                setViewMode={setViewMode}
                totalItems={filteredProducts.length}
            />

            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
            />

            <FlatList
                data={filteredProducts}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) =>
                    viewMode === 'grid' ? <GridProductCard item={item} /> : <ListProductCard item={item} />
                }
                numColumns={viewMode === 'grid' ? 2 : 1}
                columnWrapperStyle={viewMode === 'grid' ? { justifyContent: 'space-between' } : undefined}
                contentContainerStyle={{ paddingVertical: 20 }}
                showsVerticalScrollIndicator={false}
                key={viewMode}
            />

            <View style={styles.cartBadge}>
                <AnimatedCartBadge />
            </View>
        </View>
    );
};

export default ProductListing;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    cartBadge: {
        position: 'absolute',
        bottom: 80,
        right: 20,
    },
});
