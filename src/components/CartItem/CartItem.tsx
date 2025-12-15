import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';

interface CartItemProps {
    item: {
        id: number;
        title: string;
        price: number;
        discountPercentage: number;
        thumbnail: string;
        quantity: number;
        stock: number;
    };
    onQuantityChange: (itemId: number, newQuantity: number) => void;
    onRemove: (itemId: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onQuantityChange, onRemove }) => {
    const discountedPrice = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
    const quantity = item.quantity || 1;

    const handleDecrease = () => {
        onQuantityChange(item.id, quantity - 1);
    };

    const handleIncrease = () => {
        onQuantityChange(item.id, quantity + 1);
    };

    const handleRemove = () => {
        onRemove(item.id);
    };

    return (
        <View style={styles.cartItem}>
            <Image
                source={{ uri: item.thumbnail }}
                style={styles.itemImage}
                resizeMode="contain"
            />

            <View style={styles.itemDetails}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                    {item.title}
                </Text>

                <View style={styles.priceContainer}>
                    <Text style={styles.itemPrice}>${discountedPrice}</Text>
                    {item.discountPercentage > 0 && (
                        <Text style={styles.originalPrice}>${item.price}</Text>
                    )}
                </View>

                <View style={styles.itemActions}>
                    <View style={styles.quantityControl}>
                        <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={handleDecrease}
                        >
                            <Icon name="remove" size={18} color={COLORS.textPrimary} />
                        </TouchableOpacity>

                        <Text style={styles.quantityText}>{quantity}</Text>

                        <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={handleIncrease}
                        >
                            <Icon name="add" size={18} color={COLORS.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={handleRemove}
                    >
                        <Icon name="trash-outline" size={20} color={COLORS.error} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cartItem: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        flexDirection: 'row',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    itemImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: COLORS.background,
    },
    itemDetails: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    itemTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    itemPrice: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.primary,
    },
    originalPrice: {
        fontSize: 14,
        color: COLORS.textTertiary,
        textDecorationLine: 'line-through',
    },
    itemActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        borderRadius: 8,
        overflow: 'hidden',
    },
    quantityButton: {
        padding: 8,
        paddingHorizontal: 12,
    },
    quantityText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        paddingHorizontal: 12,
    },
    removeButton: {
        padding: 8,
    },
});

export default CartItem;