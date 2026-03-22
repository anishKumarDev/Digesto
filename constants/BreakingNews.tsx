import { View, Text, StyleSheet, StatusBar, ScrollView, ActivityIndicator, ToastAndroid, Image, TouchableOpacity, FlatList, useWindowDimensions } from 'react-native'
import React, { useEffect, useState, useRef } from 'react';
import SliderItem from './SliderItem';
import Animated, {
    useAnimatedRef,
    useSharedValue,
    useAnimatedScrollHandler,
    useDerivedValue,
    scrollTo,
} from 'react-native-reanimated';
import Pagination from './Pagination';


const BreakingNews = ({ newsList }) => {
    const [data, setData] = useState(newsList);
    const [paginationIndex, setPaginationIndex] = useState(0);
    const scrollX = useSharedValue(0);
    const ref = useAnimatedRef<Animated.FlatList<any>>();
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const interval = useRef<NodeJS.Timeout>();
    const offset = useSharedValue(0);
    const { width } = useWindowDimensions();



    const onScrollHandler = useAnimatedScrollHandler({
        onScroll: (e) => {
            scrollX.value = e.contentOffset.x;
        },
        onMomentumEnd: (e) => {
            offset.value = e.contentOffset.x;
        },
    })

    useEffect(() => {
        if (isAutoPlay === true) {
            interval.current = setInterval(() => {
                offset.value = offset.value + width;
            }, 5000);
        } else {
            if (interval.current) {
                clearInterval(interval.current);
            }
        }

        return () => {
            if (interval.current) {
                clearInterval(interval.current);
            }
        };
    }, [isAutoPlay, offset, width]);

    // 👇 Scroll Animation Trigger
    useDerivedValue(() => {
        scrollTo(ref, offset.value, 0, true);
    });
    const onViewableItemsChanged = ({
        viewableItems,
    }: {
        viewableItems: ViewToken[];
    }) => {
        if (
            viewableItems[0]?.index !== undefined &&
            viewableItems[0]?.index !== null
        ) {
            setPaginationIndex(
                viewableItems[0].index % newsList.length
            );
        }
    };

    // 👇 How much item should be visible before triggering change
    const viewabilityConfig = {
        itemVisiblePercentThreshold: 50,
    };

    // 👇 Required to prevent re-render issue
    const viewabilityConfigCallbackPairs = useRef([
        { viewabilityConfig, onViewableItemsChanged },
    ]);
    return (
        <View>
            <Text style={styles.breakingText}>Breaking News</Text>

            <View style={styles.slideWrapper}>
                <Animated.FlatList
                    ref={ref}
                    data={data}
                    keyExtractor={(item, index) =>
                        `${item.article_id}-${index}`
                    }
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={onScrollHandler}
                    scrollEventThrottle={16}
                    renderItem={({ item, index }) => (
                        <SliderItem item={item} index={index} scrollX={scrollX} />
                    )}
                    onEndReachedThreshold={0.5}
                    onEndReached={() => setData([...data, ...newsList])}
                    viewabilityConfigCallbackPairs={
                        viewabilityConfigCallbackPairs.current
                    }
                    onScrollBeginDrag={() => {
                        setIsAutoPlay(false);
                    }}
                    onScrollEndDrag={() => {
                        setIsAutoPlay(true);
                    }}
                />
                <Pagination
                    items={newsList}
                    paginationIndex={paginationIndex}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    breakingText: {
        fontWeight: '600',
        fontSize: 18,
        paddingHorizontal: 20,
        paddingBottom: 10,
        marginLeft: 10,
    },
    slideWrapper: {
        width: '100%',
        flex: 1,
        justifyContent: 'center',
    },
});

export default BreakingNews;