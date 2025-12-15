import React from 'react';
import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet,
    ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';

interface LoadingProps {
    message?: string;
    size?: 'small' | 'large';
    showIcon?: boolean;
    style?: ViewStyle;
}

const Loading: React.FC<LoadingProps> = ({
    message = 'Loading...',
    size = 'large',
    showIcon = false,
    style,
}) => {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.content}>
                {showIcon && (
                    <Icon
                        name="hourglass-outline"
                        size={48}
                        color={COLORS.primary}
                        style={styles.icon}
                    />
                )}

                <ActivityIndicator
                    size={size}
                    color={COLORS.primary}
                    style={styles.spinner}
                />

                {message && (
                    <Text style={styles.message}>{message}</Text>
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
    },
    icon: {
        marginBottom: 16,
    },
    spinner: {
        marginVertical: 12,
    },
    message: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: 12,
    },
});

export default Loading;