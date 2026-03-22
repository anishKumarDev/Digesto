import { View, Text, StyleSheet, StatusBar, ScrollView, ActivityIndicator, ToastAndroid, Image, TouchableOpacity, RefreshControl } from 'react-native'
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import auth from '@react-native-firebase/auth';
import Spinner from '../../constants/Spinner';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SearchBar from '../../constants/SearchBar';
import axios from 'axios';
import { NewsDataType } from '../../constants/types';
import BreakingNews from '../../constants/BreakingNews';
import Categories from '../../constants/Categories';
import NewsList from '../../constants/NewsList';
const Home = () => {
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [bellIcon, setBellIcon] = useState(false);
  const [breakingNews, setBreakingNews] = useState<NewsDataType[]>([]);
  const [getNews, setGetNews] = useState<NewsDataType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    try {
      setRefreshing(true);

      const apiKey = 'pub_557c1bac08184b3089762c97867a7618';

      const breakingURL = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=5`;

      const newsURL = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=10`;

      const breakingResponse = await axios.get(breakingURL);
      const newsResponse = await axios.get(newsURL);
      console.log('breakingResponse', breakingResponse)
      console.log('newsResponse', newsResponse)
      if (breakingResponse?.data?.results) {
        setBreakingNews(breakingResponse.data.results);
      }

      if (newsResponse?.data?.results) {
        setGetNews(newsResponse.data.results);
      }

    } catch (error) {
      ToastAndroid.show(error.message, ToastAndroid.SHORT);
    } finally {
      setRefreshing(false);
    }
  };

  const news = async (category = '', query = '') => {
    try {
      let categoryString = category ? `&category=${category}` : '';
      let searchString = query ? `&q=${query}` : '';

      const apiKey = 'pub_557c1bac08184b3089762c97867a7618';

      const NEWS = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=10${categoryString}${searchString}`;

      setIsLoading(true);

      const newsResponse = await axios.get(NEWS);

      if (newsResponse?.data?.results) {
        setGetNews(newsResponse.data.results);
      }

    } catch (error) {
      ToastAndroid.show(error.message, ToastAndroid.SHORT);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchUserData = async (category = '') => {
      let categoryString = '';
      if (category.length !== 0) {
        categoryString = `&category=${category}`
      }
      const user = auth().currentUser;
      const apiKey = 'pub_557c1bac08184b3089762c97867a7618'
      const URL = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=5`
      const response = await axios.get(URL);
      const GET_NEWS = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=10${categoryString}`
      const newsResponse = await axios.get(GET_NEWS);
      try {
        if (user && response && response.data && newsResponse && newsResponse.data) {
          await user.reload();
          const updatedUser = auth().currentUser;
          setBreakingNews(response.data.results);
          setGetNews(newsResponse.data.results)
          setUserName(updatedUser?.displayName || 'User');
        }
      } catch (error) {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();

  }, []);

  if (isLoading) {
    return (
      <Spinner />
    )
  }
  const onCategoryChange = (category) => {
    setGetNews([]);
    setSearchQuery('');
    news(category);
  };
  return (
    <>
      <StatusBar translucent backgroundColor="#fff" barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          style={{ backgroundColor: "#fff" }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={["#FF6B00"]} // Android
              tintColor="#FF6B00"   // iOS
            />
          }
        >
          <View style={styles.container}>
            <View style={styles.header}>
              <View style={styles.imageAndName}>
                <View style={styles.profileContainer}>
                  <Image source={require('../../assets/images/images.jpeg')} style={styles.profileImage} />
                </View>
                <View style={styles.nameContanier}>
                  <Text style={styles.welcomeText}>Welcome</Text>
                  <Text style={styles.userText}>{userName}!</Text>
                </View>
              </View>
              <View style={styles.nameContanier}>
                <TouchableOpacity
                  activeOpacity={0.7}

                  onPress={() => setBellIcon(!bellIcon)}
                >
                  <FontAwesome
                    name={bellIcon ? "bell" : "bell-o"}
                    size={24}
                    color={bellIcon ? "#4630EB" : "#555"}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmit={() => news('', searchQuery)}
            />
            <BreakingNews newsList={breakingNews} />
            <Categories onCategoryChange={onCategoryChange} />
            <NewsList newsList={getNews} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between'
  },
  imageAndName: {
    flexDirection: 'row',
  },
  profileContainer: {
    paddingRight: 10,
  },
  profileImage: {
    height: 50,
    width: 50,
    borderRadius: 30,
  },
  nameContanier: {
    flexDirection: 'column',
  },
  welcomeText: {
    paddingTop: 5,
  },
  userText: {
    fontWeight: 'bold',
    fontSize: 16
  },
  notificationContainer: {
    marginTop: 10,
  },
  breakingText: {
    fontWeight: '600',
    fontSize: 18,
    paddingHorizontal: 20,
  },
});
export default Home