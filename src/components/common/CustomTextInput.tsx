import React from 'react';
import {
    TextInput,
    StyleSheet,
    TextInputProps,
    KeyboardTypeOptions,
} from 'react-native';
import { COLORS } from '../../theme/Colors';

interface CustomTextInputProps extends TextInputProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType?: KeyboardTypeOptions;
    secureTextEntry?: boolean;
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    maxLength?: number;
}

const CustomTextInput: React.FC<CustomTextInputProps> = ({
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default',
    secureTextEntry = false,
    autoCapitalize = 'sentences',
    maxLength,
    ...props
}) => {
    return (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            autoCapitalize={autoCapitalize}
            maxLength={maxLength}
            placeholderTextColor={COLORS.textTertiary}
            {...props}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        borderRadius: 8,
        padding: 14,
        fontSize: 15,
        color: COLORS.textPrimary,
    },
});

export default CustomTextInput;