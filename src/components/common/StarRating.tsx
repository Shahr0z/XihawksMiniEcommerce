import React from 'react';
import { StyleSheet, Text, View } from "react-native";
import { DIMENSIONS } from "../../constants/dimensions";
import { COLORS } from "../../theme/Colors";
import Icon from 'react-native-vector-icons/Ionicons';

interface StarRatingProps {
    rating: number;
}


const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    return (
        <View style={styles.container}>
            {[...Array(5)].map((_, i) => (
                <Icon
                    key={i}
                    name={
                        i < fullStars
                            ? 'star'
                            : hasHalfStar && i === fullStars
                                ? 'star-half'
                                : 'star-outline'
                    }
                    size={DIMENSIONS.iconSize.sm}
                    color={COLORS.warning}
                    style={styles.starIcon}
                />
            ))}
            <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    starIcon: {
        marginRight: 1,
    },
    ratingText: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginLeft: 6,
        fontWeight: '600',
    },
});

export default StarRating;
