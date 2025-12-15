import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    thumbnail: string;
}

interface ListProductCardProps {
    item: Product;
}

const ListProductCard: React.FC<ListProductCardProps> = ({ item }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const fullStars = Math.floor(item.rating);
    const hasHalfStar = item.rating % 1 >= 0.5;

    const handleAddToCart = () => {
        dispatch(addToCart(item));
    };

    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => navigation.navigate('ProductDetail', { product: item })}>

            <Image source={{ uri: item.thumbnail }} style={styles.image} resizeMode="cover" />

            <View style={styles.content}>

                <View style={styles.categoryBadge}>
                    <MaterialIcon name="tag" size={10} color={COLORS.primaryDark} style={{ marginRight: 4 }} />
                    <Text style={styles.categoryText}>{item.category.toUpperCase()}</Text>
                </View>

                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.description} numberOfLines={2}>{item.description}</Text>

                <View style={styles.ratingContainer}>
                    {[...Array(5)].map((_, i) => (
                        <Icon
                            key={i}
                            name={
                                i < fullStars
                                    ? 'star'
                                    : hasHalfStar && i === fullStars
                                        ? 'star-half'
                                        : 'star-outline'
                            }
                            size={14}
                            color={COLORS.warning}
                            style={{ marginRight: 2 }}
                        />
                    ))}
                    <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
                </View>

                <View style={styles.priceContainer}>
                    <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                    {item.discountPercentage > 0 && (
                        <View style={styles.discountBadge}>
                            <MaterialIcon name="sale" size={10} color={COLORS.successDark} />
                            <Text style={styles.discountBadgeText}>-{item.discountPercentage.toFixed(0)}%</Text>
                        </View>
                    )}
                </View>
            </View>

            <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
                <Icon name="cart-outline" size={18} color={COLORS.white} />
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        marginBottom: 16,
        padding: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,
        elevation: 1,
        overflow: 'hidden',
        alignSelf: 'center',
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 12,
        marginRight: 12,
        backgroundColor: COLORS.border,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 6,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.primaryDark,
    },
    title: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    description: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    ratingText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginLeft: 4,
        fontWeight: '600',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    price: {
        fontSize: 16,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginRight: 6,
    },
    discountBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.successLight,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    discountBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.successDark,
        marginLeft: 2,
    },
    addToCartButton: {
        position: 'absolute',
        top: 8,
        right: 12,
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ListProductCard;
