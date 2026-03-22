import { View, Text, StyleSheet, StatusBar, ScrollView, ActivityIndicator, ToastAndroid, Image, TouchableOpacity, FlatList, useWindowDimensions, Touchable } from 'react-native'
import React, { useEffect, useState, useRef } from 'react';
import newsCategoryList from './NewsCategory';
import { Colors } from './Colors';

const Categories = ({ onCategoryChange }) => {
    const scrollRef = useRef<ScrollView>(null);
    const itemRef = useRef<TouchableOpacity[] | null[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleSelectCategory = (index) => {
        const selected = itemRef.current[index];
        setActiveIndex(index);
        selected?.measure((x) => {
            scrollRef.current?.scrollTo({ x: x - 20, y: 0, animated: true })
        })
        onCategoryChange(newsCategoryList[index].slug)
    }
    return (
        <View>
            <Text style={styles.breakingText}>Recommendation</Text>
            {/* <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.itemWrapper}>
                {newsCategoryList.map((item, index) => (
                    <TouchableOpacity
                        ref={(el) => (itemRef.current[index] = el)}
                        key={index}
                        style={[
                            styles.item,
                            activeIndex === index && styles.itemActive
                        ]}
                        onPress={() => handleSelectCategory(index)}
                        activeOpacity={0.8}
                    >
                        <Text
                            style={[
                                styles.itemText,
                                activeIndex === index && styles.itemTextActive
                            ]}
                        >
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView> */}
        </View>
    )
}
const styles = StyleSheet.create({
    breakingText: {
        fontWeight: '600',
        fontSize: 18,
        paddingHorizontal: 20,
        paddingBottom: 10,
        marginLeft: 5,
    },
    itemWrapper: {
        gap: 20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    item: {
        borderWidth: 1,
        borderColor: Colors.darkGrey,
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 10,
    },
    itemActive: {
        backgroundColor: Colors.logoColor,
        borderColor: Colors.logoColor,
    },
    itemText: {
        fontSize: 12,
        color: Colors.darkGrey,
        letterSpacing: 0.5,
    },
    itemTextActive: {
        fontWeight: '600',
        color: Colors.white,
    },
});

export default Categories
