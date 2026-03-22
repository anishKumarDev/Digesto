import { View, Text, StyleSheet, ImageBackground, StatusBar, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../../constants/Colors'
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'

const SplashScreen = () => {
  const navigation = useNavigation();
  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <View style={styles.container}>
        <ImageBackground
          source={require('../../assets/images/gettingStarted.jpg')}
          resizeMode='cover'
          style={styles.backgroundImage}
        >
          <View style={styles.wrapper}>
            <Animated.Text style={styles.title} entering={FadeInRight.delay(300).duration(500)}>Stay Upadted!</Animated.Text>
            <Animated.Text style={styles.description} entering={FadeInRight.delay(700).duration(500)}>Get breaking news and personalized update directly to your feed.</Animated.Text>
            <Animated.View entering={FadeInDown.delay(1200).duration(500)}>
              <TouchableOpacity style={styles.btn} activeOpacity={0.8} onPress={() => navigation.navigate('LoginScreen')}>
                <Text style={styles.btnText}>Get Started</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

        </ImageBackground>
      </View>
    </>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
  },
  wrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 30,
    paddingBottom: 50,
    backgroundColor: 'rgba(0,0,0,0.5)',
    gap: 10,
  },
  title: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: '500',
    textAlign: 'center',
    letterSpacing: 1.5,
    lineHeight: 36,
  },
  description: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 1.2,
    lineHeight: 22,
  },
  btn: {
    backgroundColor: Colors.logoColor,
    borderRadius: 10,
    paddingVertical: 10,
    marginVertical: 15,
    alignItems: 'center',
  },
  btnText: {
    color: Colors.white,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
  },
});
export default SplashScreen