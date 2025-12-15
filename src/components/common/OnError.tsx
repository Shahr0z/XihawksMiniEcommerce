import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';

interface ErrorComponentProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
    retryText?: string;
    iconName?: string;
    iconSize?: number;
    style?: ViewStyle;
}

const ErrorComponent: React.FC<ErrorComponentProps> = ({
    title = 'Oops! Something went wrong',
    message = 'We encountered an error while loading this content. Please try again.',
    onRetry,
    retryText = 'Try Again',
    iconName = 'alert-circle-outline',
    iconSize = 80,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.content}>
                <Icon
                    name={iconName}
                    size={iconSize}
                    color={COLORS.error}
                    style={styles.icon}
                />

                <Text style={styles.title}>{title}</Text>

                <Text style={styles.message}>{message}</Text>

                {onRetry && (
                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={onRetry}
                        activeOpacity={0.7}
                    >
                        <Icon
                            name="refresh"
                            size={20}
                            color={COLORS.white}
                            style={styles.buttonIcon}
                        />
                        <Text style={styles.retryText}>{retryText}</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        padding: 20,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: 320,
    },
    icon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: 12,
    },
    message: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 24,
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        gap: 8,
    },
    buttonIcon: {
        marginRight: 4,
    },
    retryText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.white,
    },
});

export default ErrorComponent;