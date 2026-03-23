import messaging from '@react-native-firebase/messaging';
import { Alert, PermissionsAndroid, Platform } from 'react-native';


const NOVU_API_KEY = '64ecf99448a2863940a3186a3a33d5c2'; // Use with caution!
const NOVU_BASE_URL = 'https://api.novu.co/v1';

export const registerNovuSubscriber = async (userDetails, fcmToken) => {
  console.log('userDetails', userDetails);
  console.log('fcmToken', fcmToken);
  try {
    const identifyResponse = await fetch(`${NOVU_BASE_URL}/subscribers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `ApiKey ${NOVU_API_KEY}`,
      },
      body: JSON.stringify({
        subscriberId: userDetails.id || userDetails.email,
        email: userDetails.email,
        firstName: userDetails.name || 'User',
      }),
    });

    const identifyData = await identifyResponse.json();
    console.log('Novu Subscriber Identified:', identifyData);

    if (fcmToken) {
      const credentialResponse = await fetch(
        `${NOVU_BASE_URL}/subscribers/${userDetails.id || userDetails.email}/credentials`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `ApiKey ${NOVU_API_KEY}`,
          },
          body: JSON.stringify({
            providerId: 'fcm',
            integrationIdentifier: 'firebase-cloud-messaging', 
            credentials: {
              deviceTokens: [fcmToken], 
            },
          }),
        }
      );

      const credData = await credentialResponse.json();
      console.log('FCM Credentials Linked to Novu:', credData);
    }

    return { success: true };
  } catch (error) {
    console.error('Novu Subscriber API Error:', error);
    throw error;
  }
};
export const requestUserPermission = async () => {
  console.log('Platform.OS', Platform.OS);
  console.log('Platform.OS', Platform.Version);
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