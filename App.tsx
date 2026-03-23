import React, { useEffect, useState } from 'react';
import {
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ToastAndroid from 'react-native/Libraries/Components/ToastAndroid/ToastAndroid';

import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ForgetPasswordScreen from './src/screens/ForgetPasswordScreen';
import Home from './src/screens/Home';
import Discover from './src/screens/Discover';
import Saved from './src/screens/Saved';
import Settings from './src/screens/Settings';
import NewsDetails from './src/screens/NewsDetails';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Spinner from './constants/Spinner';
import {
  requestUserPermission,
  notificationListener
} from './src/screens/notificationService';
import { NovuProvider } from '@novu/react-native';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const getTabBarIcon = (routeName, focused, color, size) => {
  let iconName;

  if (routeName === 'Home') {
    iconName = focused ? 'home' : 'home-outline';
  } else if (routeName === 'Discover') {
    iconName = focused ? 'compass' : 'compass-outline';
  } else if (routeName === 'Saved') {
    iconName = focused ? 'bookmarks' : 'bookmarks-outline';
  } else if (routeName === 'Settings') {
    iconName = focused ? 'settings' : 'settings-outline';
  }

  return <Ionicons name={iconName} size={size} color={color} />;
};

function MyTabs({ setIsLogged }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) =>
          getTabBarIcon(route.name, focused, color, size),
        tabBarActiveTintColor: '#ed1c24',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          paddingBottom: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Discover" component={Discover} />
      <Tab.Screen name="Saved" component={Saved} />
      <Tab.Screen name="Settings">
        {() => <Settings setIsLogged={setIsLogged} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    requestUserPermission();
    const unsubscribe = notificationListener();
    return unsubscribe;
  }, []);


  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const data = await AsyncStorage.getItem('loginData');

        if (data !== null) {
          const parsedData = JSON.parse(data);
          if (parsedData.rememberMe === true) {
            setIsLogged(true);
          }
        }
      } catch (error) {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      } finally {
        setIsLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <NovuProvider
      applicationIdentifier="DpQceqzJH6pX"
      subscriberId="69c0e2b01a9425ab0aeee343"
     // socketUrl="wss://socket.novu.co"
    >
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isLogged ? (
            <Stack.Screen name="MyTabs">
              {() => <MyTabs setIsLogged={setIsLogged} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="SplashScreen" component={SplashScreen} />
              <Stack.Screen name="LoginScreen">
                {() => <LoginScreen setIsLogged={setIsLogged} />}
              </Stack.Screen>
              <Stack.Screen name="SignUpScreen">
                {() => <SignUpScreen setIsLogged={setIsLogged} />}
              </Stack.Screen>
              <Stack.Screen
                name="ForgetPasswordScreen"
                component={ForgetPasswordScreen}
              />
            </>
          )}

          <Stack.Screen name="NewsDetails" component={NewsDetails} />
        </Stack.Navigator>
      </NavigationContainer>
    </NovuProvider >
  );
}

export default App;