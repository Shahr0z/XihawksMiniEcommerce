import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { COLORS } from '../../theme/Colors';
import ImageGallery from '../../components/ImageGallery/ImageGallery';
import ReviewCard from '../../components/ReviewsCard/ReviewCard';
import AnimatedCartBadge from '../../components/common/AnimatedCartBadge';

interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    images: string[];
    availabilityStatus: string;
    reviews: Review[];
    sku: string;
    shippingInformation: string;
    warrantyInformation: string;
    returnPolicy: string;
}

interface Review {
    reviewerName: string;
    rating: number;
    comment: string;
}

interface RouteParams {
    product: Product;
}

interface Props {
    route: { params: RouteParams };
    navigation: any;
}

const ProductDetailScreen: React.FC<Props> = ({ route, navigation }) => {
    const { product } = route.params;
    const dispatch = useDispatch();
    const [quantity, setQuantity] = useState(1);
    const [isFavorite, setIsFavorite] = useState(false);

    const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

    const renderStars = (rating: number) => {
        return (
            <View style={styles.starsContainer}>
                {Array.from({ length: 5 }).map((_, i) => (
                    <Icon
                        key={i}
                        name={i < Math.floor(rating) ? 'star' : 'star-outline'}
                        size={16}
                        color={i < Math.floor(rating) ? COLORS.warning : COLORS.textTertiary}
                    />
                ))}
            </View>
        );
    };

    const handleAddToCart = () => {
        dispatch(addToCart({ ...product, quantity }));

    };

    const handleQuantityDecrease = () => {
        setQuantity(Math.max(1, quantity - 1));
    };

    const handleQuantityIncrease = () => {
        setQuantity(Math.min(product.stock, quantity + 1));
    };

    const renderReviewItem = ({ item }: { item: Review }) => (
        <ReviewCard review={item} />
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.headerButton}
                    onPress={() => navigation.goBack()}
                >
                    <Icon name="chevron-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>

                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.headerButton}
                        onPress={() => setIsFavorite(!isFavorite)}
                    >
                        <Icon
                            name={isFavorite ? 'heart' : 'heart-outline'}
                            size={24}
                            color={isFavorite ? COLORS.error : COLORS.textPrimary}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerButton}>
                        <Icon name="share-social-outline" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Image Gallery */}
                <ImageGallery
                    images={product.images}
                    discountPercentage={product.discountPercentage}
                />

                {/* Product Info */}
                <View style={styles.infoSection}>
                    <View style={styles.brandBadge}>
                        <Text style={styles.brandText}>{product.brand}</Text>
                    </View>

                    <Text style={styles.title}>{product.title}</Text>

                    <View style={styles.ratingContainer}>
                        {renderStars(product.rating)}
                        <Text style={styles.ratingText}>
                            {product.rating.toFixed(1)} ({product.reviews.length} reviews)
                        </Text>
                    </View>

                    <View style={styles.priceContainer}>
                        <Text style={styles.discountedPrice}>${discountedPrice}</Text>
                        <Text style={styles.originalPrice}>${product.price}</Text>
                    </View>

                    <Text style={styles.description}>{product.description}</Text>

                    {/* Stock Status */}
                    <View style={styles.stockContainer}>
                        <View style={styles.stockDot} />
                        <Text style={styles.stockText}>
                            {product.availabilityStatus} - {product.stock} units available
                        </Text>
                    </View>

                    {/* Product Details */}
                    <View style={styles.detailsContainer}>
                        <DetailRow label="SKU" value={product.sku} />
                        <DetailRow label="Category" value={product.category} />
                        <DetailRow label="Shipping" value={product.shippingInformation} />
                        <DetailRow label="Warranty" value={product.warrantyInformation} />
                        <DetailRow label="Return Policy" value={product.returnPolicy} />
                    </View>
                </View>

                {/* Reviews Section */}
                <View style={styles.reviewsSection}>
                    <Text style={styles.reviewsTitle}>Customer Reviews</Text>
                    <FlatList
                        data={product.reviews}
                        renderItem={renderReviewItem}
                        keyExtractor={(item, index) => index.toString()}
                        scrollEnabled={false}
                    />
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.quantitySelector}>
                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={handleQuantityDecrease}
                    >
                        <Text style={styles.quantityButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{quantity}</Text>
                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={handleQuantityIncrease}
                    >
                        <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.addToCartButton}
                    onPress={handleAddToCart}
                    activeOpacity={0.8}
                >
                    <Icon name="cart-outline" size={20} color={COLORS.white} />
                    <Text style={styles.addToCartText}>
                        Add to Cart - ${(parseFloat(discountedPrice) * quantity).toFixed(2)}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.cartBadgeContainer}>
                <AnimatedCartBadge />
            </View>
        </View>
    );
};

interface DetailRowProps {
    label: string;
    value: string;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value }) => (
    <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>{label}:</Text>
        <Text style={styles.detailValue}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerButton: {
        padding: 8,
    },
    headerRight: {
        flexDirection: 'row',
        gap: 12,
    },
    infoSection: {
        backgroundColor: COLORS.white,
        marginTop: 8,
        padding: 20,
    },
    brandBadge: {
        alignSelf: 'flex-start',
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 12,
    },
    brandText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: '600',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 12,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 16,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    ratingText: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 12,
        marginBottom: 20,
    },
    discountedPrice: {
        fontSize: 32,
        fontWeight: '700',
        color: COLORS.primary,
    },
    originalPrice: {
        fontSize: 20,
        color: COLORS.textTertiary,
        textDecorationLine: 'line-through',
    },
    description: {
        color: COLORS.textSecondary,
        lineHeight: 24,
        marginBottom: 20,
        fontSize: 15,
    },
    stockContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 12,
        backgroundColor: COLORS.successLight,
        borderRadius: 8,
        marginBottom: 20,
    },
    stockDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.success,
    },
    stockText: {
        color: COLORS.successDark,
        fontSize: 14,
        fontWeight: '500',
    },
    detailsContainer: {
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 20,
        gap: 12,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailLabel: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    detailValue: {
        color: COLORS.textPrimary,
        fontWeight: '500',
        fontSize: 14,
        flex: 1,
        textAlign: 'right',
    },
    reviewsSection: {
        backgroundColor: COLORS.white,
        marginTop: 8,
        padding: 20,
    },
    reviewsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        padding: 16,
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
    },
    quantitySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        borderRadius: 8,
        overflow: 'hidden',
    },
    quantityButton: {
        padding: 12,
        paddingHorizontal: 16,
        backgroundColor: COLORS.background,
    },
    quantityButtonText: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    quantityText: {
        paddingHorizontal: 16,
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    addToCartButton: {
        flex: 1,
        backgroundColor: COLORS.primary,
        padding: 16,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    addToCartText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    cartBadgeContainer: {
        position: 'absolute',
        bottom: 80,
        right: 20,
    },
});

export default ProductDetailScreen;