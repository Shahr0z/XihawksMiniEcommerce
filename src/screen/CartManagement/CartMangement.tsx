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
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';
import { removeFromCart, addToCart, decreaseQuantity } from '../../store/slices/cartSlice';
import { RootState } from '../../store/index';
import CartItem from '../../components/CartItem/CartItem';
import ConfirmationModal from '../../components/common/ConfirmationModal';

interface CartManagementProps {
    navigation: any;
}

interface CartItemType {
    id: number;
    title: string;
    price: number;
    discountPercentage: number;
    thumbnail: string;
    quantity: number;
    stock: number;
}

const CartManagement: React.FC<CartManagementProps> = ({ navigation }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const [removeModalVisible, setRemoveModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<number | null>(null);

    const updateQuantity = (itemId: number, newQuantity: number) => {
        const item = cartItems.find(i => i.id === itemId);
        if (!item) return;

        if (newQuantity < 1) {
            showRemoveConfirmation(itemId);
            return;
        }

        if (newQuantity > item.quantity) {
            dispatch(addToCart(item));
        } else {
            dispatch(decreaseQuantity(itemId));
        }
    };

    const showRemoveConfirmation = (itemId: number) => {
        setItemToRemove(itemId);
        setRemoveModalVisible(true);
    };

    const handleConfirmRemove = () => {
        if (itemToRemove !== null) {
            dispatch(removeFromCart(itemToRemove));
        }
        setRemoveModalVisible(false);
        setItemToRemove(null);
    };

    const handleCancelRemove = () => {
        setRemoveModalVisible(false);
        setItemToRemove(null);
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => {
            const price = item.price * (1 - item.discountPercentage / 100);
            return total + price * (item.quantity || 1);
        }, 0);
    };

    const calculateTotal = () => {
        const subtotal = calculateSubtotal();
        const tax = subtotal * 0.1;
        const shipping = subtotal > 50 ? 0 : 5.99;
        return subtotal + tax + shipping;
    };

    const renderCartItem = ({ item }: { item: CartItemType }) => (
        <CartItem
            item={item}
            onQuantityChange={updateQuantity}
            onRemove={showRemoveConfirmation}
        />
    );

    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.1;
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = calculateTotal();

    if (cartItems.length === 0) {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.headerButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Icon name="chevron-back" size={24} color={COLORS.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Shopping Cart</Text>
                    <View style={styles.headerButton} />
                </View>

                <View style={styles.emptyContainer}>
                    <Icon name="cart-outline" size={100} color={COLORS.textTertiary} />
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>
                        Add some products to get started
                    </Text>
                    <TouchableOpacity
                        style={styles.shopButton}
                        onPress={() => navigation.navigate('ProductListing')}
                    >
                        <Text style={styles.shopButtonText}>Start Shopping</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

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
                <Text style={styles.headerTitle}>Shopping Cart ({cartItems.length})</Text>
                <View style={styles.headerButton} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <FlatList
                    data={cartItems}
                    renderItem={renderCartItem}
                    keyExtractor={item => item.id.toString()}
                    scrollEnabled={false}
                    contentContainerStyle={styles.cartList}
                />

                {/* Price Summary */}
                <View style={styles.summaryContainer}>
                    <Text style={styles.summaryTitle}>Order Summary</Text>

                    <SummaryRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
                    <SummaryRow label="Tax (10%)" value={`$${tax.toFixed(2)}`} />
                    <SummaryRow
                        label="Shipping"
                        value={shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    />

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                    </View>
                </View>

                <View style={{ height: 140 }} />
            </ScrollView>

            {/* Checkout Button */}
            <View style={styles.bottomBar}>
                <View style={styles.bottomTotal}>
                    <Text style={styles.bottomTotalLabel}>Total</Text>
                    <Text style={styles.bottomTotalValue}>${total.toFixed(2)}</Text>
                </View>
                <TouchableOpacity
                    style={styles.checkoutButton}
                    onPress={() => navigation.navigate('Checkout')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
                    <Icon name="arrow-forward" size={20} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            {/* Confirmation Modal */}
            <ConfirmationModal
                visible={removeModalVisible}
                title="Remove Item"
                message="Are you sure you want to remove this item from your cart?"
                confirmText="Remove"
                cancelText="Cancel"
                onConfirm={handleConfirmRemove}
                onCancel={handleCancelRemove}
                iconName="trash-outline"
                iconColor={COLORS.error}
            />
        </View>
    );
};

interface SummaryRowProps {
    label: string;
    value: string;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value }) => (
    <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>{label}</Text>
        <Text style={styles.summaryValue}>{value}</Text>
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
        width: 40,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginTop: 24,
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 32,
    },
    shopButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 8,
    },
    shopButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    cartList: {
        padding: 16,
    },
    summaryContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 20,
        margin: 16,
        marginTop: 0,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 15,
        color: COLORS.textSecondary,
    },
    summaryValue: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 16,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    totalValue: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.primary,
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
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
    },
    bottomTotal: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    bottomTotalLabel: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
    bottomTotalValue: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    checkoutButton: {
        backgroundColor: COLORS.primary,
        padding: 16,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    checkoutButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CartManagement;

// import React from 'react';
// import {
//     View,
//     Text,
//     Image,
//     ScrollView,
//     TouchableOpacity,
//     FlatList,
//     StyleSheet,
//     StatusBar,
//     Alert,
// } from 'react-native';
// import { useSelector, useDispatch } from 'react-redux';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { COLORS } from '../../theme/Colors';
// import { removeFromCart, addToCart, decreaseQuantity } from '../../store/slices/cartSlice';
// import { RootState } from '../../store/index';

// interface CartManagementProps {
//     navigation: any;
// }

// const CartManagement: React.FC<CartManagementProps> = ({ navigation }) => {
//     const dispatch = useDispatch();
//     const cartItems = useSelector((state: RootState) => state.cart.items);

//     const updateQuantity = (itemId: number, newQuantity: number) => {
//         const item = cartItems.find(i => i.id === itemId);
//         if (!item) return;

//         if (newQuantity < 1) {
//             handleRemoveItem(itemId);
//             return;
//         }

//         if (newQuantity > item.quantity) {
//             // Increase quantity
//             dispatch(addToCart(item));
//         } else {
//             // Decrease quantity
//             dispatch(decreaseQuantity(itemId));
//         }
//     };

//     const handleRemoveItem = (itemId: number) => {
//         Alert.alert(
//             'Remove Item',
//             'Are you sure you want to remove this item from cart?',
//             [
//                 { text: 'Cancel', style: 'cancel' },
//                 {
//                     text: 'Remove',
//                     style: 'destructive',
//                     onPress: () => {
//                         dispatch(removeFromCart(itemId));
//                     },
//                 },
//             ]
//         );
//     };

//     const calculateSubtotal = () => {
//         return cartItems.reduce((total, item) => {
//             const price = item.price * (1 - item.discountPercentage / 100);
//             return total + price * (item.quantity || 1);
//         }, 0);
//     };

//     const calculateTotal = () => {
//         const subtotal = calculateSubtotal();
//         const tax = subtotal * 0.1; // 10% tax
//         const shipping = subtotal > 50 ? 0 : 5.99;
//         return subtotal + tax + shipping;
//     };

//     const renderCartItem = ({ item }: { item: any }) => {
//         const discountedPrice = (item.price * (1 - item.discountPercentage / 100)).toFixed(2);
//         const quantity = item.quantity || 1;

//         return (
//             <View style={styles.cartItem}>
//                 <Image
//                     source={{ uri: item.thumbnail }}
//                     style={styles.itemImage}
//                     resizeMode="contain"
//                 />

//                 <View style={styles.itemDetails}>
//                     <Text style={styles.itemTitle} numberOfLines={2}>
//                         {item.title}
//                     </Text>

//                     <View style={styles.priceContainer}>
//                         <Text style={styles.itemPrice}>${discountedPrice}</Text>
//                         {item.discountPercentage > 0 && (
//                             <Text style={styles.originalPrice}>${item.price}</Text>
//                         )}
//                     </View>

//                     <View style={styles.itemActions}>
//                         <View style={styles.quantityControl}>
//                             <TouchableOpacity
//                                 style={styles.quantityButton}
//                                 onPress={() => updateQuantity(item.id, quantity - 1)}
//                             >
//                                 <Icon name="remove" size={18} color={COLORS.textPrimary} />
//                             </TouchableOpacity>

//                             <Text style={styles.quantityText}>{quantity}</Text>

//                             <TouchableOpacity
//                                 style={styles.quantityButton}
//                                 onPress={() => updateQuantity(item.id, quantity + 1)}
//                             >
//                                 <Icon name="add" size={18} color={COLORS.textPrimary} />
//                             </TouchableOpacity>
//                         </View>

//                         <TouchableOpacity
//                             style={styles.removeButton}
//                             onPress={() => handleRemoveItem(item.id)}
//                         >
//                             <Icon name="trash-outline" size={20} color={COLORS.error} />
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>
//         );
//     };

//     const subtotal = calculateSubtotal();
//     const tax = subtotal * 0.1;
//     const shipping = subtotal > 50 ? 0 : 5.99;
//     const total = calculateTotal();

//     if (cartItems.length === 0) {
//         return (
//             <View style={styles.container}>
//                 <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

//                 <View style={styles.header}>
//                     <TouchableOpacity
//                         style={styles.headerButton}
//                         onPress={() => navigation.goBack()}
//                     >
//                         <Icon name="chevron-back" size={24} color={COLORS.textPrimary} />
//                     </TouchableOpacity>
//                     <Text style={styles.headerTitle}>Shopping Cart</Text>
//                     <View style={styles.headerButton} />
//                 </View>

//                 <View style={styles.emptyContainer}>
//                     <Icon name="cart-outline" size={100} color={COLORS.textTertiary} />
//                     <Text style={styles.emptyTitle}>Your cart is empty</Text>
//                     <Text style={styles.emptySubtitle}>
//                         Add some products to get started
//                     </Text>
//                     <TouchableOpacity
//                         style={styles.shopButton}
//                         onPress={() => navigation.navigate('ProductListing')}
//                     >
//                         <Text style={styles.shopButtonText}>Start Shopping</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.container}>
//             <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

//             {/* Header */}
//             <View style={styles.header}>
//                 <TouchableOpacity
//                     style={styles.headerButton}
//                     onPress={() => navigation.goBack()}
//                 >
//                     <Icon name="chevron-back" size={24} color={COLORS.textPrimary} />
//                 </TouchableOpacity>
//                 <Text style={styles.headerTitle}>Shopping Cart ({cartItems.length})</Text>
//                 <View style={styles.headerButton} />
//             </View>

//             <ScrollView showsVerticalScrollIndicator={false}>
//                 <FlatList
//                     data={cartItems}
//                     renderItem={renderCartItem}
//                     keyExtractor={item => item.id.toString()}
//                     scrollEnabled={false}
//                     contentContainerStyle={styles.cartList}
//                 />

//                 {/* Price Summary */}
//                 <View style={styles.summaryContainer}>
//                     <Text style={styles.summaryTitle}>Order Summary</Text>

//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Subtotal</Text>
//                         <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
//                     </View>

//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Tax (10%)</Text>
//                         <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
//                     </View>

//                     <View style={styles.summaryRow}>
//                         <Text style={styles.summaryLabel}>Shipping</Text>
//                         <Text style={styles.summaryValue}>
//                             {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
//                         </Text>
//                     </View>

//                     <View style={styles.divider} />

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Total</Text>
//                         <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
//                     </View>
//                 </View>

//                 <View style={{ height: 140 }} />
//             </ScrollView>

//             {/* Checkout Button */}
//             <View style={styles.bottomBar}>
//                 <View style={styles.bottomTotal}>
//                     <Text style={styles.bottomTotalLabel}>Total</Text>
//                     <Text style={styles.bottomTotalValue}>${total.toFixed(2)}</Text>
//                 </View>
//                 <TouchableOpacity
//                     style={styles.checkoutButton}
//                     onPress={() => navigation.navigate('Checkout')}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
//                     <Icon name="arrow-forward" size={20} color={COLORS.white} />
//                 </TouchableOpacity>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: COLORS.background,
//     },
//     centerContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: COLORS.background,
//     },
//     loadingText: {
//         fontSize: 16,
//         color: COLORS.textSecondary,
//     },
//     header: {
//         backgroundColor: COLORS.white,
//         paddingHorizontal: 16,
//         paddingVertical: 12,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         borderBottomWidth: 1,
//         borderBottomColor: COLORS.border,
//     },
//     headerButton: {
//         padding: 8,
//         width: 40,
//     },
//     headerTitle: {
//         fontSize: 18,
//         fontWeight: '600',
//         color: COLORS.textPrimary,
//     },
//     emptyContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         paddingHorizontal: 40,
//     },
//     emptyTitle: {
//         fontSize: 24,
//         fontWeight: '700',
//         color: COLORS.textPrimary,
//         marginTop: 24,
//         marginBottom: 8,
//     },
//     emptySubtitle: {
//         fontSize: 16,
//         color: COLORS.textSecondary,
//         textAlign: 'center',
//         marginBottom: 32,
//     },
//     shopButton: {
//         backgroundColor: COLORS.primary,
//         paddingHorizontal: 32,
//         paddingVertical: 14,
//         borderRadius: 8,
//     },
//     shopButtonText: {
//         color: COLORS.white,
//         fontSize: 16,
//         fontWeight: '600',
//     },
//     cartList: {
//         padding: 16,
//     },
//     cartItem: {
//         backgroundColor: COLORS.white,
//         borderRadius: 12,
//         padding: 12,
//         marginBottom: 12,
//         flexDirection: 'row',
//         shadowColor: COLORS.shadow,
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.05,
//         shadowRadius: 4,
//         elevation: 2,
//     },
//     itemImage: {
//         width: 80,
//         height: 80,
//         borderRadius: 8,
//         backgroundColor: COLORS.background,
//     },
//     itemDetails: {
//         flex: 1,
//         marginLeft: 12,
//         justifyContent: 'space-between',
//     },
//     itemTitle: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: COLORS.textPrimary,
//         marginBottom: 4,
//     },
//     priceContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 8,
//     },
//     itemPrice: {
//         fontSize: 18,
//         fontWeight: '700',
//         color: COLORS.primary,
//     },
//     originalPrice: {
//         fontSize: 14,
//         color: COLORS.textTertiary,
//         textDecorationLine: 'line-through',
//     },
//     itemActions: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//     },
//     quantityControl: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         backgroundColor: COLORS.background,
//         borderRadius: 8,
//         overflow: 'hidden',
//     },
//     quantityButton: {
//         padding: 8,
//         paddingHorizontal: 12,
//     },
//     quantityText: {
//         fontSize: 16,
//         fontWeight: '600',
//         color: COLORS.textPrimary,
//         paddingHorizontal: 12,
//     },
//     removeButton: {
//         padding: 8,
//     },
//     summaryContainer: {
//         backgroundColor: COLORS.white,
//         borderRadius: 12,
//         padding: 20,
//         margin: 16,
//         marginTop: 0,
//     },
//     summaryTitle: {
//         fontSize: 18,
//         fontWeight: '600',
//         color: COLORS.textPrimary,
//         marginBottom: 16,
//     },
//     summaryRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 12,
//     },
//     summaryLabel: {
//         fontSize: 15,
//         color: COLORS.textSecondary,
//     },
//     summaryValue: {
//         fontSize: 15,
//         fontWeight: '500',
//         color: COLORS.textPrimary,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: COLORS.border,
//         marginVertical: 16,
//     },
//     totalRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//     },
//     totalLabel: {
//         fontSize: 18,
//         fontWeight: '700',
//         color: COLORS.textPrimary,
//     },
//     totalValue: {
//         fontSize: 22,
//         fontWeight: '700',
//         color: COLORS.primary,
//     },
//     bottomBar: {
//         position: 'absolute',
//         bottom: 0,
//         left: 0,
//         right: 0,
//         backgroundColor: COLORS.white,
//         padding: 16,
//         paddingBottom: 20,
//         borderTopWidth: 1,
//         borderTopColor: COLORS.border,
//         shadowColor: COLORS.shadow,
//         shadowOffset: { width: 0, height: -4 },
//         shadowOpacity: 0.08,
//         shadowRadius: 12,
//         elevation: 8,
//     },
//     bottomTotal: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 12,
//     },
//     bottomTotalLabel: {
//         fontSize: 16,
//         color: COLORS.textSecondary,
//     },
//     bottomTotalValue: {
//         fontSize: 20,
//         fontWeight: '700',
//         color: COLORS.textPrimary,
//     },
//     checkoutButton: {
//         backgroundColor: COLORS.primary,
//         padding: 16,
//         borderRadius: 8,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         gap: 8,
//     },
//     checkoutButtonText: {
//         color: COLORS.white,
//         fontSize: 16,
//         fontWeight: '600',
//     },
// });

// export default CartManagement;
