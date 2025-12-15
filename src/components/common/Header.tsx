import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../theme/Colors';

interface HeaderProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
    totalItems: number;
}

const Header: React.FC<HeaderProps> = ({
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    totalItems,
}) => {
    return (
        <View style={styles.header}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            <View style={styles.headerTop}>
                <View style={styles.headerLeft}>
                    <MaterialIcon name="storefront" size={32} color={COLORS.white} />
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>Product Store</Text>
                        <Text style={styles.headerSubtitle}>
                            <Icon name="cube-outline" size={12} color={COLORS.primaryLight} /> {totalItems} items
                        </Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.viewToggle}
                    onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                    activeOpacity={0.7}
                >
                    <Icon
                        name={viewMode === 'grid' ? 'list' : 'grid'}
                        size={24}
                        color={COLORS.white}
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.searchBar}>
                <Icon name="search" size={20} color={COLORS.gray400} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    placeholderTextColor={COLORS.gray400}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                        <Icon name="close-circle" size={20} color={COLORS.gray400} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};


const styles = StyleSheet.create({
    header: {
        backgroundColor: COLORS.primary,
        paddingTop: Platform.OS === 'ios' ? 40 : 20,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        shadowColor: COLORS.shadowPrimary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTextContainer: {
        marginLeft: 12,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        fontSize: 13,
        color: COLORS.primaryLight,
        marginTop: 2,
        fontWeight: '500',
    },
    viewToggle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.overlayLight,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        marginLeft: 12,
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    clearButton: {
        padding: 4,
    },
});

export default Header;
