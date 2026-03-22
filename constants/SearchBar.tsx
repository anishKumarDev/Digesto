import { View, Text, StyleSheet, StatusBar, ScrollView, ActivityIndicator, ToastAndroid, Image, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from './Colors';

const SearchBar = ({ value, onChangeText, onSubmit }) => {
    return (
        <View style={styles.container}>
            <View style={styles.searchBar}>
                <Ionicons
                    name='search-outline'
                    size={20}
                    color={Colors.lightGrey}
                />

                <TextInput
                    style={styles.searchText}
                    placeholder='Search'
                    placeholderTextColor={Colors.lightGrey}
                    autoCapitalize='none'
                    value={value}
                    onChangeText={onChangeText}
                    onSubmitEditing={onSubmit}
                    returnKeyType="search"
                />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        marginVertical: 20,
    },
    searchBar: {
        backgroundColor: '#E4E4E4',
        paddingHorizontal: 12,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchText: {
        fontSize: 14,
        flex: 1,
        color: Colors.darkGrey,
        marginLeft: 10,
    },
});
export default SearchBar