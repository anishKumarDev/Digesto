import { View, StyleSheet } from 'react-native';
import React from 'react';
import Animated from 'react-native-reanimated';
import { Colors } from './Colors';

const Pagination = ({ items, paginationIndex }) => {
    return (
        <View style={styles.container}>
            {items.map((_, index) => (
                <Animated.View
                    key={index.toString()}
                    style={[
                        styles.dot,
                        {
                            backgroundColor:
                                paginationIndex === index
                                    ? Colors.logoColor
                                    : Colors.darkGrey,
                        },
                    ]}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dot: {
        height: 8,
        width: 8,
        marginHorizontal: 4,
        borderRadius: 8,
    },
});

export default Pagination;