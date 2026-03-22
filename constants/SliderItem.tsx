import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from './Colors';

import Animated, {
    useAnimatedStyle,
    interpolate,
    Extrapolation,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native'

const { width } = Dimensions.get('screen');

const SliderItem = ({ item, index, scrollX }) => {
    const navigation = useNavigation();

    const onHandlePress = (item) => {
        console.log('Item', item);
        navigation.navigate('NewsDetails', { newsItem: item });
    }
    const rnStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    translateX: interpolate(
                        scrollX.value,
                        [(index - 1) * width, index * width, (index + 1) * width],
                        [-width * 0.15, 0, width * 0.15],
                        Extrapolation.CLAMP
                    ),
                },
                {
                    scale: interpolate(
                        scrollX.value,
                        [(index - 1) * width, index * width, (index + 1) * width],
                        [0.9, 1, 0.9],
                        Extrapolation.CLAMP
                    ),
                },
            ],
        };
    });

    return (
        <TouchableOpacity
            onPress={() => onHandlePress(item)}
        >
            <Animated.View style={[styles.itemWrapper, rnStyle]}>
                <Image
                    source={{ uri: item.image_url }}
                    style={styles.image}
                    resizeMode="cover"
                />

                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.background}
                >
                    <View style={styles.sourceInfo}>
                        {item.source_icon && (
                            <Image
                                source={{ uri: item.source_icon }}
                                style={styles.sourceImage}
                            />
                        )}
                        <Text style={styles.sourceName}>
                            {item.source_name}
                        </Text>
                    </View>

                    <Text style={styles.title} numberOfLines={2}>
                        {item.title}
                    </Text>
                </LinearGradient>
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    itemWrapper: {
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: width - 60,
        height: 180,
        borderRadius: 20,
    },
    background: {
        position: 'absolute',
        left: 30,
        width: width - 60,
        height: 180,
        borderRadius: 20,
        padding: 20,
        justifyContent: 'flex-end',
    },
    sourceInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    sourceImage: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginRight: 6,
    },
    sourceName: {
        color: Colors.white,
        fontSize: 12,
        fontWeight: '600',
    },
    title: {
        fontSize: 14,
        color: Colors.white,
        fontWeight: '600',
    },
});

export default SliderItem;