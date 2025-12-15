import React, { useState } from 'react';
import {
    View,
    Image,
    TouchableOpacity,
    FlatList,
    Dimensions,
    StyleSheet,
} from 'react-native';
import { Text } from 'react-native';
import ImageView from 'react-native-image-viewing';
import { COLORS } from '../../theme/Colors';

const { width } = Dimensions.get('window');

interface ImageGalleryProps {
    images: string[];
    discountPercentage?: number;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
    images,
    discountPercentage = 0
}) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);

    const renderImageItem = ({ item }: { item: string }) => (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setIsImageViewerOpen(true)}
        >
            <Image
                source={{ uri: item }}
                style={styles.productImage}
                resizeMode="contain"
            />
        </TouchableOpacity>
    );

    const onViewableItemsChanged = ({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentImageIndex(viewableItems[0].index || 0);
        }
    };

    const viewabilityConfig = {
        itemVisiblePercentThreshold: 50,
    };

    const imageUrls = images.map(uri => ({ uri }));

    return (
        <View style={styles.imageSection}>
            <FlatList
                data={images}
                renderItem={renderImageItem}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
            />

            {discountPercentage > 0 && (
                <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                        -{discountPercentage.toFixed(0)}%
                    </Text>
                </View>
            )}

            {/* Image Indicators */}
            {images.length > 1 && (
                <View style={styles.indicatorsContainer}>
                    {images.map((_, idx) => (
                        <View
                            key={idx}
                            style={[
                                styles.indicator,
                                currentImageIndex === idx && styles.activeIndicator,
                            ]}
                        />
                    ))}
                </View>
            )}

            {/* Image Viewer */}
            <ImageView
                images={imageUrls}
                imageIndex={currentImageIndex}
                visible={isImageViewerOpen}
                onRequestClose={() => setIsImageViewerOpen(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    imageSection: {
        backgroundColor: COLORS.white,
        paddingBottom: 16,
    },
    productImage: {
        width: width,
        height: 300,
    },
    discountBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: COLORS.error,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    discountText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '600',
    },
    indicatorsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        marginTop: 16,
    },
    indicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.borderLight,
    },
    activeIndicator: {
        backgroundColor: COLORS.primary,
    },
});

export default ImageGallery;