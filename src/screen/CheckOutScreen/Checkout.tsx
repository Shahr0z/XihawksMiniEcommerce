import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';
import { clearCart } from '../../store/slices/cartSlice';
import { RootState } from '../../store/index';
import CustomTextInput from '../../components/common/CustomTextInput';
import ConfirmationModal from '../../components/common/ConfirmationModal';

interface CheckoutScreenProps {
    navigation: any;
}

const TAX_RATE = 0.1;
const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 5.99;

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ navigation }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const [shippingExpanded, setShippingExpanded] = useState(true);
    const [paymentExpanded, setPaymentExpanded] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        country: '',
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
    });

    const updateField = useCallback((key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    }, []);

    const calculateSubtotal = useCallback((): number => {
        return cartItems.reduce((total, item) => {
            const price = item.price * (1 - item.discountPercentage / 100);
            return total + price * (item.quantity || 1);
        }, 0);
    }, [cartItems]);

    const subtotal = calculateSubtotal();
    const tax = subtotal * TAX_RATE;
    const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + tax + shipping;

    const formatCardNumber = (value: string): string => {
        const cleaned = value.replace(/\s/g, '');
        return cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    };

    const handleCardNumberChange = (text: string): void => {
        const cleaned = text.replace(/\s/g, '');
        if (cleaned.length <= 16) {
            updateField('cardNumber', cleaned);
        }
    };

    const handleExpiryDateChange = (text: string): void => {
        const cleaned = text.replace(/\D/g, '');
        let formatted = cleaned;
        if (cleaned.length >= 2) {
            formatted = `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
        }
        if (formatted.length <= 5) {
            updateField('expiryDate', formatted);
        }
    };

    const handlePlaceOrder = () => {
        setShowConfirmModal(true);
    };

    const confirmOrder = () => {
        setShowConfirmModal(false);
        dispatch(clearCart());

        setTimeout(() => {
            navigation.navigate('ProductListing');
        }, 100);
    };

    if (cartItems.length === 0) {
        navigation.navigate('Cart');
        return null;
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            <View style={styles.header}>
                <TouchableOpacity style={styles.headerButton} onPress={() => navigation.goBack()}>
                    <Icon name="chevron-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={styles.headerButton} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Order Summary */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Icon name="receipt-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Order Summary</Text>
                    </View>

                    <View style={styles.summaryContainer}>
                        {cartItems.map((item) => {
                            const itemPrice = item.price * (1 - item.discountPercentage / 100);
                            const quantity = item.quantity || 1;
                            return (
                                <View key={item.id} style={styles.summaryItem}>
                                    <View style={styles.summaryItemInfo}>
                                        <Text style={styles.summaryItemTitle} numberOfLines={1}>
                                            {item.title}
                                        </Text>
                                        <Text style={styles.summaryItemQuantity}>Qty: {quantity}</Text>
                                    </View>
                                    <Text style={styles.summaryItemPrice}>
                                        ${(itemPrice * quantity).toFixed(2)}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                </View>

                {/* Shipping Information */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.sectionHeader}
                        onPress={() => setShippingExpanded(!shippingExpanded)}
                    >
                        <Icon name="location-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Shipping Information</Text>
                        <Icon
                            name={shippingExpanded ? 'chevron-up' : 'chevron-down'}
                            size={20}
                            color={COLORS.textSecondary}
                        />
                    </TouchableOpacity>

                    {shippingExpanded && (
                        <View style={styles.formContainer}>
                            <CustomTextInput
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChangeText={(text) => updateField('fullName', text)}
                            />
                            <CustomTextInput
                                placeholder="Email Address"
                                value={formData.email}
                                onChangeText={(text) => updateField('email', text)}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                            <CustomTextInput
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChangeText={(text) => updateField('phone', text)}
                                keyboardType="phone-pad"
                            />
                            <CustomTextInput
                                placeholder="Address"
                                value={formData.address}
                                onChangeText={(text) => updateField('address', text)}
                            />
                            <View style={styles.rowInputs}>
                                <View style={styles.halfInput}>
                                    <CustomTextInput
                                        placeholder="City"
                                        value={formData.city}
                                        onChangeText={(text) => updateField('city', text)}
                                    />
                                </View>
                                <View style={styles.halfInput}>
                                    <CustomTextInput
                                        placeholder="Zip Code"
                                        value={formData.zipCode}
                                        onChangeText={(text) => updateField('zipCode', text)}
                                        keyboardType="numeric"
                                    />
                                </View>
                            </View>
                            <CustomTextInput
                                placeholder="Country"
                                value={formData.country}
                                onChangeText={(text) => updateField('country', text)}
                            />
                        </View>
                    )}
                </View>

                {/* Payment Information */}
                <View style={styles.section}>
                    <TouchableOpacity
                        style={styles.sectionHeader}
                        onPress={() => setPaymentExpanded(!paymentExpanded)}
                    >
                        <Icon name="card-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Payment Information</Text>
                        <Icon
                            name={paymentExpanded ? 'chevron-up' : 'chevron-down'}
                            size={20}
                            color={COLORS.textSecondary}
                        />
                    </TouchableOpacity>

                    {paymentExpanded && (
                        <View style={styles.formContainer}>
                            <CustomTextInput
                                placeholder="Card Number"
                                value={formatCardNumber(formData.cardNumber)}
                                onChangeText={handleCardNumberChange}
                                keyboardType="numeric"
                                maxLength={19}
                            />
                            <CustomTextInput
                                placeholder="Cardholder Name"
                                value={formData.cardName}
                                onChangeText={(text) => updateField('cardName', text)}
                                autoCapitalize="words"
                            />
                            <View style={styles.rowInputs}>
                                <View style={styles.halfInput}>
                                    <CustomTextInput
                                        placeholder="MM/YY"
                                        value={formData.expiryDate}
                                        onChangeText={handleExpiryDateChange}
                                        keyboardType="numeric"
                                        maxLength={5}
                                    />
                                </View>
                                <View style={styles.halfInput}>
                                    <CustomTextInput
                                        placeholder="CVV"
                                        value={formData.cvv}
                                        onChangeText={(text) => updateField('cvv', text)}
                                        keyboardType="numeric"
                                        maxLength={4}
                                        secureTextEntry
                                    />
                                </View>
                            </View>
                            <View style={styles.securePayment}>
                                <Icon name="shield-checkmark" size={16} color={COLORS.success} />
                                <Text style={styles.secureText}>
                                    Your payment information is secure
                                </Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Price Breakdown */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Icon name="calculator-outline" size={20} color={COLORS.primary} />
                        <Text style={styles.sectionTitle}>Price Details</Text>
                    </View>

                    <View style={styles.priceBreakdown}>
                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>Subtotal</Text>
                            <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
                        </View>
                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>Tax (10%)</Text>
                            <Text style={styles.priceValue}>${tax.toFixed(2)}</Text>
                        </View>
                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>Shipping</Text>
                            <Text style={styles.priceValue}>
                                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                            </Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.totalRow}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                        </View>
                    </View>
                </View>

                <View style={{ height: 140 }} />
            </ScrollView>

            <View style={styles.bottomBar}>
                <View style={styles.bottomTotal}>
                    <Text style={styles.bottomTotalLabel}>Total Amount</Text>
                    <Text style={styles.bottomTotalValue}>${total.toFixed(2)}</Text>
                </View>
                <TouchableOpacity
                    style={styles.placeOrderButton}
                    onPress={handlePlaceOrder}
                    activeOpacity={0.8}
                >
                    <Icon name="checkmark-circle" size={20} color={COLORS.white} />
                    <Text style={styles.placeOrderText}>Place Order</Text>
                </TouchableOpacity>
            </View>

            <ConfirmationModal
                visible={showConfirmModal}
                title="Confirm Your Order"
                message={`Total Amount: $${total.toFixed(2)}\n\nProceed with payment?`}
                iconName="checkmark-circle"
                iconColor={COLORS.success}
                confirmText="Place Order"
                cancelText="Cancel"
                onConfirm={confirmOrder}
                onCancel={() => setShowConfirmModal(false)}
            />
        </KeyboardAvoidingView>
    );
};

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
    section: {
        backgroundColor: COLORS.white,
        marginTop: 8,
        padding: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        flex: 1,
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    summaryContainer: {
        gap: 12,
    },
    summaryItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    summaryItemInfo: {
        flex: 1,
        marginRight: 12,
    },
    summaryItemTitle: {
        fontSize: 15,
        color: COLORS.textPrimary,
        fontWeight: '500',
        marginBottom: 4,
    },
    summaryItemQuantity: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    summaryItemPrice: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.primary,
    },
    formContainer: {
        gap: 12,
    },
    rowInputs: {
        flexDirection: 'row',
        gap: 12,
    },
    halfInput: {
        flex: 1,
    },
    securePayment: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: COLORS.successLight,
        padding: 10,
        borderRadius: 8,
        marginTop: 4,
    },
    secureText: {
        fontSize: 13,
        color: COLORS.successDark,
        fontWeight: '500',
    },
    priceBreakdown: {
        gap: 12,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceLabel: {
        fontSize: 15,
        color: COLORS.textSecondary,
    },
    priceValue: {
        fontSize: 15,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 8,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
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
    placeOrderButton: {
        backgroundColor: COLORS.primary,
        padding: 16,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    placeOrderText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CheckoutScreen;
