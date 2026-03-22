import messaging from '@react-native-firebase/messaging';
import { Alert, PermissionsAndroid, Platform } from 'react-native';

export const requestUserPermission = async () => {
  console.log('Platform.OS',Platform.OS);
  console.log('Platform.OS',Platform.Version);
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
  }

  const authStatus = await messaging().requestPermission();

  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  console.log('Permission:', enabled);
};

export const getFcmToken = async () => {
  try {
    const token = await messaging().getToken();
    console.log('FCM Token:', token);
    return token;
  } catch (error) {
    console.log('Token error:', error);
  }
};

export const notificationListener = () => {
  return messaging().onMessage(async remoteMessage => {
    Alert.alert(
      remoteMessage?.notification?.title || 'Notification',
      remoteMessage?.notification?.body || 'You have a new message'
    );
  });
};

export const backgroundHandler = () => {
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Background message:', remoteMessage);
  });
};

export const subscribeToTopic = async (topic) => {
  await messaging().subscribeToTopic(topic);
  console.log('Subscribed:', topic);
};

export const unsubscribeFromTopic = async (topic) => {
  await messaging().unsubscribeFromTopic(topic);
  console.log('Unsubscribed:', topic);
}; 