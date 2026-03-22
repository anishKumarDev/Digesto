import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  StatusBar,
  ToastAndroid,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import Spinner from '../../constants/Spinner';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';

const Settings = ({ setIsLogged }) => {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        const user = auth().currentUser;

        if (user) {
          // Sync with Firebase
          await user.reload();
          const updatedUser = auth().currentUser;

          setUserName(updatedUser?.displayName || 'User');
          setEmail(updatedUser?.email || 'email');
          setImageUri(updatedUser?.photoURL || null);

          // Get local password
          const data = await AsyncStorage.getItem("loginData");
          if (data) {
            const parsedData = JSON.parse(data);
            if (parsedData?.password) {
              setPassword(parsedData.password);
            }
          }
        }
      } catch (error) {
        console.log("Fetch User Data Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const selectImage = () => {
    Alert.alert(
      "Profile Picture",
      "How would you like to select your photo?",
      [
        { text: "Camera", onPress: openCamera },
        { text: "Gallery", onPress: openGallery },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const openCamera = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        ToastAndroid.show("Camera permission denied", ToastAndroid.SHORT);
        return;
      }
    }

    const result = await launchCamera({
      mediaType: 'photo',
      quality: 0.6, // Compressed for faster upload
      maxWidth: 800,
      maxHeight: 800,
    });

    if (!result.didCancel && result.assets) {
      uploadImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.6,
      maxWidth: 800,
      maxHeight: 800,
    });

    if (!result.didCancel && result.assets) {
      uploadImage(result.assets[0].uri);
    }
  };

  // UPDATED UPLOAD LOGIC
  const uploadImage = async (uri) => {
    try {
      setIsLoading(true);
      const user = auth().currentUser;
      if (!user) return;

      // 1. Create a unique reference using timestamp
      // This prevents the 'object-not-found' error caused by overlapping references
      const filename = `${user.uid}_${Date.now()}.jpg`;
      const imageRef = storage().ref(`profileImages/${filename}`);

      // 2. Start the upload task
      const task = imageRef.putFile(uri);

      // 3. Wait for completion
      await task;

      // 4. Get the URL (This is now safe because task is finished)
      const downloadURL = await imageRef.getDownloadURL();

      // 5. Update Firebase Auth Profile
      await user.updateProfile({
        photoURL: downloadURL,
      });

      // 6. Force a reload to sync local state
      await user.reload();
      const updatedUser = auth().currentUser;

      setImageUri(updatedUser?.photoURL);
      ToastAndroid.show("Profile updated successfully!", ToastAndroid.SHORT);

    } catch (error) {
      console.error("Upload Error:", error);
      ToastAndroid.show("Upload failed. Please try again.", ToastAndroid.SHORT);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await auth().signOut();
      await AsyncStorage.removeItem('loginData');
      setIsLogged(false);
      ToastAndroid.show("Logged out", ToastAndroid.SHORT);
    } catch (error) {
      ToastAndroid.show(error.message, ToastAndroid.SHORT);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <Spinner />;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#ff5f6d" />
      <SafeAreaView style={{ flex: 1 }}>
        <LinearGradient colors={['#ff5f6d', '#ffc371']} style={styles.header} />

        <View style={styles.card}>
          <View style={styles.avatarContainer}>
            <TouchableOpacity onPress={selectImage} activeOpacity={0.9}>
              <Image
                source={
                  imageUri
                    ? { uri: imageUri }
                    : require('../../assets/images/images.jpeg')
                }
                style={styles.avatar}
              />
              <View style={styles.editIcon}>
                <MaterialIcons name="camera-alt" size={16} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput style={styles.input} value={userName} editable={false} />

            <Text style={styles.label}>Email Address</Text>
            <TextInput style={styles.input} value={email} editable={false} />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
             // secureTextEntry
              editable={false}
            />
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 250,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  card: {
    backgroundColor: '#fff',
    flex: 1,
    marginTop: -60,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 25,
    paddingTop: 20,
    // Add shadow for better look
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  avatarContainer: {
    alignSelf: 'center',
    marginTop: -90,
  },
  avatar: {
    height: 130,
    width: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#fff',
  },
  editIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#ff5f6d',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
  },
  form: {
    marginTop: 20,
  },
  label: {
    fontSize: 13,
    color: '#aaa',
    marginTop: 15,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginTop: 8,
    color: '#333',
    fontSize: 15,
  },
  logoutBtn: {
    borderWidth: 1.5,
    borderColor: '#ff5f6d',
    height: 55,
    borderRadius: 15,
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: '#ff5f6d',
    fontWeight: 'bold',
    fontSize: 16,
  },
});