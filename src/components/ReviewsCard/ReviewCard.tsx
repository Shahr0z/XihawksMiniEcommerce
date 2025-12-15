import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../theme/Colors';

interface Review {
    reviewerName: string;
    rating: number;
    comment: string;
}

interface ReviewCardProps {
    review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    const renderStars = (rating: number) => {
        return (
            <View style={styles.starsContainer}>
                {Array.from({ length: 5 }).map((_, i) => (
                    <Icon
                        key={i}
                        name={i < Math.floor(rating) ? 'star' : 'star-outline'}
                        size={16}
                        color={i < Math.floor(rating) ? COLORS.warning : COLORS.textTertiary}
                    />
                ))}
            </View>
        );
    };

    return (
        <View style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
                <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                {renderStars(review.rating)}
            </View>
            <Text style={styles.reviewComment}>{review.comment}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    reviewCard: {
        padding: 16,
        borderRadius: 12,
        backgroundColor: COLORS.background,
        marginBottom: 12,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    reviewerName: {
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    reviewComment: {
        color: COLORS.textSecondary,
        fontSize: 14,
    },
});

export default ReviewCard;