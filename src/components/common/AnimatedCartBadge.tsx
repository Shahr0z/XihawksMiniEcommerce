import React, { useEffect, useRef } from 'react';
import {
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const AnimatedCartBadge: React.FC = () => {
    const navigation = useNavigation();
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const cartCount = cartItems.length;

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const bounceAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (cartCount > 0) {
            animateBadge();
        }
    }, [cartCount]);

    const animateBadge = () => {
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1.3,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        Animated.sequence([
            Animated.timing(bounceAnim, {
                toValue: -10,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.spring(bounceAnim, {
                toValue: 0,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();
    };

    if (cartCount === 0) {
        return null;
    }

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => navigation.navigate('Cart' as never)}
            activeOpacity={0.7}
        >
            <Animated.View
                style={[
                    styles.iconContainer,
                    { transform: [{ translateY: bounceAnim }] },
                ]}
            >
                <Icon name="cart-outline" size={28} color={COLORS.textPrimary} />

                <Animated.View
                    style={[
                        styles.badge,
                        { transform: [{ scale: scaleAnim }] },
                    ]}
                >
                    <Text style={styles.badgeText}>
                        {cartCount > 99 ? '99+' : cartCount}
                    </Text>
                </Animated.View>
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 8,
        backgroundColor: COLORS.primaryLight,
        borderRadius: 24,
    },
    iconContainer: {
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: COLORS.error,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: 11,
        fontWeight: '700',
    },
});

export default AnimatedCartBadge;
