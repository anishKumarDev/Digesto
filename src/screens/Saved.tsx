import { View, Text, StyleSheet, TouchableOpacity, Image, StatusBar, ImageBackground, ToastAndroid, ScrollView, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useRoute, useNavigation, useIsFocused } from '@react-navigation/native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../../constants/Colors';
import { formatDistanceStrict } from "date-fns";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Spinner from '../../constants/Spinner';
import { SafeAreaView } from 'react-native-safe-area-context'
import axios from 'axios';

const Saved = () => {
  const navigation = useNavigation();
  const [bookmarkNews, setBookmarkNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused();

  useEffect(() => {
    fetchBookmark();
  }, [isFocused]);


  const fetchBookmark = async () => {
    try {
      setIsLoading(true);

      const stored = await AsyncStorage.getItem("bookmarks");
      console.log('stored', stored)
      const res = stored ? JSON.parse(stored) : [];

      if (res.length > 0) {
        const query_string = res.join(",");
        console.log('query_string', query_string)
        const apiKey = "pub_557c1bac08184b3089762c97867a7618";
        const URL = `https://newsdata.io/api/1/latest?apikey=${apiKey}&id=${query_string}`;

        const response = await axios.get(URL);
        console.log('response', response);
        const news = response.data.results;
        setBookmarkNews(news);
      } else {
        setBookmarkNews([]);
      }

      setIsLoading(false);
    } catch (error) {
      console.log("Fetch error:", error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Spinner />
    )
  }

  const onHandlePress = (item) => {
    console.log('Item', item);
    navigation.navigate('NewsDetails', { newsItem: item });
  }

  return (
    <>
      <StatusBar translucent backgroundColor="#fff" barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <View style={{ paddingTop: 20 }}>
          <FlatList
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10 }}
            data={bookmarkNews}
            keyExtractor={(item) => item.article_id.toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity activeOpacity={0.8} onPress={() => onHandlePress(item)}>
                <View style={styles.itemContanier}>
                  <Image
                    source={{ uri: item.image_url }}
                    style={styles.itemImage}
                  />

                  <View style={styles.itemInfo}>
                    <Text style={styles.itemCategory}>
                      {item.category}
                    </Text>

                    <Text style={styles.itemTitle}>
                      {item.title}
                    </Text>

                    <View style={styles.itemSourceInfo}>
                      <Image
                        source={{ uri: item.source_icon }}
                        style={styles.itemSourceImage}
                      />
                      <Text style={styles.itemSourceName}>
                        {item.source_name}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ textAlign: "center", paddingTop: 300, fontSize: 20 }}>
                  No Saved News
                </Text>
              </View>
            }
          />
        </View>
      </SafeAreaView>
    </>
  );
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
export default Saved