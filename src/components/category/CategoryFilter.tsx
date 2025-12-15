import React from 'react';
import {
    View,
    ScrollView,
    TouchableOpacity,
    Text,
    StyleSheet
} from 'react-native';
import { COLORS } from '../../theme/Colors';

interface CategoryFilterProps {
    categories: string[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
}

const CategoryButton: React.FC<{
    category: string;
    isSelected: boolean;
    onPress: () => void;
}> = ({ category, isSelected, onPress }) => (
    <TouchableOpacity
        style={[styles.categoryButton, isSelected && styles.categoryButtonActive]}
        onPress={onPress}
        activeOpacity={0.7}
    >
        <Text
            style={[
                styles.categoryButtonText,
                isSelected && styles.categoryButtonTextActive
            ]}
        >
            {category.charAt(0).toUpperCase() + category.slice(1)}
        </Text>
    </TouchableOpacity>
);

const CategoryFilter: React.FC<CategoryFilterProps> = ({
    categories,
    selectedCategory,
    setSelectedCategory,
}) => {
    return (
        <View style={styles.categorySection}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryScroll}
            >
                {categories.map(cat => (
                    <CategoryButton
                        key={cat}
                        category={cat}
                        isSelected={selectedCategory === cat}
                        onPress={() => setSelectedCategory(cat)}
                    />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    categorySection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingLeft: 20,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    categoryScroll: {
        paddingRight: 16,
    },
    categoryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: COLORS.border,
        marginRight: 10,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    categoryButtonActive: {
        backgroundColor: COLORS.primary,
    },
    categoryButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    categoryButtonTextActive: {
        color: COLORS.white,
    },
});


export default CategoryFilter;
