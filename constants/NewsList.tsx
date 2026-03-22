import { View, Text, StyleSheet, StatusBar, ScrollView, ActivityIndicator, ToastAndroid, Image, TouchableOpacity, FlatList, useWindowDimensions, Touchable } from 'react-native'
import React, { useEffect, useState, useRef } from 'react';
import { Colors } from './Colors';
import { useNavigation } from '@react-navigation/native'


const NewsList = ({ newsList }) => {
    const navigation = useNavigation();

    const onHandlePress = (item) => {
        console.log('Item', item);
        navigation.navigate('NewsDetails', { newsItem: item });
    }

    return (
        <View style={styles.container}>
            {
                newsList.map((item, index) => (
                    <TouchableOpacity
                        key={index} // Don't forget the key!
                        activeOpacity={0.8}
                        onPress={() => onHandlePress(item)}
                    >
                        <View style={styles.itemContanier}>
                            <Image source={{ uri: item.image_url }} style={styles.itemImage} />
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemCategory}>{item.category}</Text>
                                <Text style={styles.itemTitle}>{item.title}</Text>
                                <View style={styles.itemSourceInfo}>
                                    <Image source={{ uri: item.source_icon }} style={styles.itemSourceImage} />
                                    <Text style={styles.itemSourceName}>{item.source_name}</Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))
            }
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
    },
    itemContanier: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        flex: 1,
        gap: 10,
    },
    itemImage: {
        height: 100,
        width: 90,
        borderRadius: 20,
        marginRight: 10,
    },
    itemInfo: {
        flex: 1,
        gap: 10,
        justifyContent: 'space-between',
    },
    itemCategory: {
        fontSize: 12,
        color: Colors.darkGrey,
        textTransform: 'capitalize'
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.black,
    },
    itemSourceInfo: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center'
    },
    itemSourceImage: {
        height: 20,
        width: 20,
        borderRadius: 20,
    },
    itemSourceName: {
        fontSize: 10,
        fontWeight: '400',
        color: Colors.darkGrey,
    },
});
export default NewsList