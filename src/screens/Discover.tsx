import { View, Text, StyleSheet, StatusBar, ScrollView, TouchableOpacity, ToastAndroid, Image, RefreshControl } from 'react-native'
import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context'
import SearchBar from '../../constants/SearchBar'
import newsCategoryList from '../../constants/NewsCategory'
import CountryList from '../../constants/CountryList';
import { Colors } from '../../constants/Colors'
import CheckBox from './CheckBox';
import { NewsDataType } from '../../constants/types';
import axios from 'axios';
import Spinner from '../../constants/Spinner';
import { useNavigation } from '@react-navigation/native'

const Discover = () => {
  const scrollRef = useRef<ScrollView>(null);
  const itemRef = useRef<TouchableOpacity[] | null[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [getNews, setGetNews] = useState<NewsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);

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
    const fetchData = async (category = '') => {
      let categoryString = '';
      if (category.length !== 0) {
        categoryString = `&category=${category}`
      }
      const apiKey = 'pub_557c1bac08184b3089762c97867a7618';
      const GET_NEWS = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=en&image=1&removeduplicate=1&size=10${categoryString}`
      const newsResponse = await axios.get(GET_NEWS);
      console.log('newsResponse', newsResponse);
      try {
        if (newsResponse && newsResponse.data) {
          setGetNews(newsResponse.data.results)
        }
      } catch (error) {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);
  if (isLoading) {
    return (
      <Spinner />
    )
  }
  const onCategoryChange = (category) => {
    setGetNews([]);
    news(category);
  };
  const handleSelectCategory = (index) => {
    const selected = itemRef.current[index];
    setActiveIndex(index);
    setSearchQuery('');
    selected?.measure((x) => {
      scrollRef.current?.scrollTo({ x: x - 20, y: 0, animated: true })
    })
    onCategoryChange(newsCategoryList[index].slug)
  }
  const onHandlePress = (item) => {
    console.log('Item', item);
    navigation.navigate('NewsDetails', { newsItem: item });
  }
  return (
    <>
      <StatusBar translucent backgroundColor="#fff" barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ backgroundColor: "#fff" }}>
          <View style={styles.container}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmit={() => news('', searchQuery)}
            />
            <ScrollView ref={scrollRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.itemWrapper}>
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
            </ScrollView>
            {
              getNews.map((item, index) => (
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
        </ScrollView>
      </SafeAreaView>
    </>
  )
}


const styles = StyleSheet.create({
  breakingText: {
    fontWeight: '600',
    fontSize: 18,
    paddingHorizontal: 20,
    paddingBottom: 5,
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
  itemContanier: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    flex: 1,
    gap: 10,
    marginHorizontal: 20,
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
export default Discover