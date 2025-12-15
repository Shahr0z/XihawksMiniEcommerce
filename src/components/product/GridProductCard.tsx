import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 32) / 2;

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

interface GridProductCardProps {
    item: Product;
}

const GridProductCard: React.FC<GridProductCardProps> = ({ item }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const fullStars = Math.floor(item.rating);
    const hasHalfStar = item.rating % 1 >= 0.5;

    const handleAddToCart = () => {
        dispatch(addToCart(item));
    };


    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => navigation.navigate('ProductDetail', { product: item })}>

            <View style={styles.imageContainer}>
                <Image source={{ uri: item.thumbnail }} style={styles.image} resizeMode="cover" />
                {item.discountPercentage > 0 && (
                    <View style={styles.discountOverlay}>
                        <Icon name="pricetag" size={12} color={COLORS.white} />
                        <Text style={styles.discountText}>{item.discountPercentage.toFixed(0)}%</Text>
                    </View>
                )}
            </View>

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
                            style={{ marginRight: 1 }}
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
        width: ITEM_WIDTH,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        marginBottom: 16,
        marginHorizontal: 8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,
        elevation: 1,
        overflow: 'hidden',
    },
    imageContainer: {
        position: 'relative',
        height: 160,
        backgroundColor: COLORS.border,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    discountOverlay: {
        position: 'absolute',
        top: 10,
        right: 10,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.error,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    discountText: {
        color: COLORS.white,
        fontSize: 11,
        fontWeight: '700',
        marginLeft: 4,
    },
    content: {
        padding: 12,
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        marginBottom: 6,
        alignSelf: 'flex-start',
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
        marginBottom: 4,
    },
    description: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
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
        marginBottom: 8,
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: 8,
        borderRadius: 16,
        width: 32,
        height: 32,
        position: 'absolute',
        top: 140,
        right: 10,
    },
    addToCartText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '700',
        marginLeft: 6,
    },
});

export default GridProductCard;
