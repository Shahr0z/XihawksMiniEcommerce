import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const DIMENSIONS = {
    screenWidth: width,
    screenHeight: height,

    // Item Sizes
    gridItemWidth: (width - 48) / 2,
    listImageWidth: 130,

    // Spacing
    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 20,
        xxl: 24,
        xxxl: 32,
    },

    // Border Radius
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 20,
        xxl: 24,
        round: 22,
        full: 9999,
    },

    // Icon Sizes
    iconSize: {
        xs: 10,
        sm: 14,
        md: 18,
        lg: 22,
        xl: 32,
        xxl: 64,
        xxxl: 80,
    },

    // Component Heights
    searchBarHeight: 52,
    buttonHeight: 44,
    cardImageHeight: 160,
} as const;