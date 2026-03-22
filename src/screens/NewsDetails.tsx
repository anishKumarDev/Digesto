import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar, ImageBackground, ToastAndroid } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useRoute, useNavigation } from '@react-navigation/native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../../constants/Colors';
import { formatDistanceStrict } from "date-fns";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Spinner from '../../constants/Spinner';

const NewsDetails = (props) => {
    const navigation = useNavigation();
    const [bookmark, setBookmark] = useState(false)
    const route = useRoute();
    const [isLoading, setIsLoading] = useState(true);
    const { newsItem } = route.params; // Access your article data here
    console.log('newsItem', newsItem)


    const STORAGE_KEY = "bookmarks";

useEffect(() => {
    checkBookmark();
}, []);

const checkBookmark = async () => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const bookmarks = stored ? JSON.parse(stored) : [];

        if (bookmarks.includes(newsItem.article_id)) {
            setBookmark(true);
        } else {
            setBookmark(false);
        }
    } catch (error) {
        console.log("Check error:", error);
    }
};


const saveBookmark = async (newsId) => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const bookmarks = stored ? JSON.parse(stored) : [];

        if (!bookmarks.includes(newsId)) {
            bookmarks.push(newsId);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
            setBookmark(true);
            ToastAndroid.show("News saved", ToastAndroid.SHORT);
        }
    } catch (error) {
        console.log("Save error:", error);
    }
};

const removeBookmark = async (newsId) => {
    try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const bookmarks = stored ? JSON.parse(stored) : [];

        const updated = bookmarks.filter(id => id !== newsId);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

        setBookmark(false);
        ToastAndroid.show("News Unsaved", ToastAndroid.SHORT);
    } catch (error) {
        console.log("Remove error:", error);
    }
};
    // useEffect(() => {
    //     if (!isLoading) {
    //         renderBookmark(newsItem.article_id);
    //     }
    // }, [isLoading]);
    // if (isLoading) {
    //     return (
    //         <Spinner />
    //     )
    // }
    // const saveBookmark = async (newsId: string) => {
    //     setBookmark(true)
    //     await AsyncStorage.getItem('bookmark').then((token) => {
    //         const res = JSON.parse(token);
    //         if (res != null) {
    //             let data = res.find((value: string) => value === newsId);
    //             if (data == null) {
    //                 res.push(newsId);
    //                 AsyncStorage.setItem('saved', JSON.stringify(res));
    //                 ToastAndroid.show('News saved', ToastAndroid.SHORT);
    //             }
    //         } else {
    //             let bookmark = [];
    //             bookmark.push(newsId);
    //             AsyncStorage.setItem('saved', JSON.stringify(bookmark));
    //             ToastAndroid.show('News saved', ToastAndroid.SHORT);
    //         }
    //     })
    // }




    // const removeBookmark = async (newsId: string) => {
    //     setBookmark(false)
    //     const bookmark = await AsyncStorage.getItem('saved').then((token) => {
    //         const res = JSON.parse(token);
    //         return res.filter((id: string) => id !== newsId);
    //     })
    //     await AsyncStorage.setItem('bookmark', JSON.stringify(bookmark))
    //     ToastAndroid.show('News Unsaved', ToastAndroid.SHORT);
    // }


    // const renderBookmark = async (newsId: string) => {
    //     await AsyncStorage.getItem('bookmark').then((token) => {
    //         const res = JSON.parse(token);
    //         if (res != null) {
    //             let data = res.find((value: string) => value === newsId);
    //             return data == null ? setBookmark(false) : setBookmark(true);
    //         }
    //     })
    // }

    return (
        <>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
            <View style={{ flex: 1 }}>
                <ImageBackground
                    source={{ uri: newsItem.image_url }}
                    resizeMode="cover"
                    style={{ height: 500 }}
                >
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={{ flex: 1 }}
                    >
                        <View style={styles.container}>

                            {/* HEADER */}
                            <View style={styles.headerContainer}>
                                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()} activeOpacity={0.8}>
                                    <Ionicons name="arrow-back" size={26} color="white" />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.backButton}
                                    onPress={() => bookmark
                                        ? removeBookmark(newsItem.article_id)
                                        : saveBookmark(newsItem.article_id)
                                    }
                                    activeOpacity={0.8}
                                >
                                    <FontAwesome
                                        name={bookmark ? "bookmark" : "bookmark-o"}
                                        size={26}
                                        color={bookmark ? "#ED4956" : "white"}
                                    />
                                </TouchableOpacity>
                            </View>
                            <View style={{ flex: 1, }} />
                            <View>
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    style={styles.categoryButton}
                                >
                                    <Text style={styles.categoryText}>
                                        {newsItem.category}
                                    </Text>
                                </TouchableOpacity>
                                <Text style={styles.categoryTitle}>
                                    {newsItem.title}
                                </Text>

                                <View style={styles.trendingContainer}>
                                    <Text style={styles.trendingText}>
                                        Trending
                                    </Text>
                                    <Text style={{ color: 'white', fontWeight: '600', fontSize: 16, paddingHorizontal: 10 }}>.</Text>
                                    <Text style={{ color: "white" }}>
                                        {formatDistanceStrict(
                                            new Date(newsItem.pubDate.replace(" ", "T")),
                                            new Date(),
                                            { addSuffix: true }
                                        )}
                                    </Text>
                                </View>
                            </View>

                        </View>
                    </LinearGradient>
                </ImageBackground>
                <View style={styles.detailsContainer}>
                    <View style={styles.itemSourceInfo}>
                        <Image source={{ uri: newsItem.source_icon }} style={styles.itemSourceImage} />
                        <Text style={styles.itemSourceName}>{newsItem.source_name}</Text>
                        <MaterialCommunityIcons
                            name="check-decagram"
                            size={18}
                            color="#0095f6"
                        />
                    </View>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 25, paddingTop: 14 }}>{newsItem.description}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 25 }}>{newsItem.description}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 25 }}>{newsItem.description}</Text>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 25 }}>{newsItem.description}</Text>
                </View>
            </View>
        </>

    )
}
const styles = StyleSheet.create({
    wholeContainer: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        flex: 1
    },
    background: {
        position: 'absolute',
        top: 30,
        width: '100%',
        height: 470,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 25,
    },
    container: {
        flex: 1,
        marginTop: 15,
        paddingHorizontal: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: "rgba(255,255,255,0.2)",
    },
    categoryAndTitleContainer: {
        flex: 1,
        justifyContent: "space-between"
    },
    categoryBackground: {
        backgroundColor: 'blue',
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 10,
        borderWidth: 1,
    },
    categoryButton: {
        alignSelf: "flex-start",
        backgroundColor: "#ed1c24",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
        marginBottom: 10,
        marginTop: -20,
    },

    categoryText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
        textTransform: 'capitalize'
    },
    categoryTitle: {
        color: '#fff',
        fontSize: 25,
        fontWeight: "600",
        marginBottom: 10,
    },
    trendingContainer: {
        flexDirection: 'row',
        marginBottom: 60,  // extra spacing
    },
    trendingText: {
        color: 'white',
        fontSize: 15,
    },
    detailsContainer: {
        flex: 1,
        paddingTop: 28,
        paddingHorizontal: 15,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        backgroundColor: 'white',
        marginTop: -40,
        zIndex: 10,   // Important
    },
    itemSourceInfo: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center'
    },
    itemSourceImage: {
        height: 45,
        width: 45,
        borderRadius: 20,
    },
    itemSourceName: {
        fontSize: 25,
        fontWeight: '600',
        color: Colors.darkBlack,
        paddingLeft: 10
    },
});
export default NewsDetails