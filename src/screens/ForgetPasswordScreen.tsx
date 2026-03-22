import { View, Text, StatusBar, StyleSheet, Image, TextInput, TouchableOpacity, ToastAndroid, ScrollView, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Colors } from '../../constants/Colors'
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { sendPasswordReset } from '../../authentication/Auth';


const ForgetPasswordScreen = () => {
    const navigation = useNavigation();
    const scheme = useColorScheme()

    const placeholderColor = scheme === 'dark' ? '#aaa' : '#666'
    const [email, setEmail] = useState('');
    const handleSetPassword = async () => {
        if (!email) {
            ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
            return;
        }
        try {
            await sendPasswordReset(email);
            ToastAndroid.show('Password link send to your email address', ToastAndroid.SHORT);
            setEmail('');
            navigation.goBack();
        } catch (error) {
            ToastAndroid.show(error.message, ToastAndroid.SHORT);
            setEmail('')
        }
    }
    return (
        <>
            <StatusBar translucent backgroundColor="transparent" barStyle="dark-content" />
            <ScrollView style={{ backgroundColor: Colors.white }}>
                <View style={styles.container}>
                    <View style={styles.logo}>
                        <Image source={require('../../assets/images/logo.png')} style={styles.logoImage} />
                        <Text style={styles.logoTitle}>DIGESTO</Text>
                        <Text style={styles.logoDescription}>Forgotten your password? Enter the email address you used to register your mobile and we will send you a password reset link.</Text>
                    </View>
                    <View style={styles.containerEmail}>
                        <View style={styles.inputContainerEmail}>
                            <TextInput
                                style={styles.inputEmail}
                                placeholder="Email"
                                keyboardType="email-address"
                                placeholderTextColor={placeholderColor}
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.btn}
                        activeOpacity={0.8}
                        onPress={handleSetPassword}
                    >
                        <Text style={styles.btnText}>Send Link</Text>

                    </TouchableOpacity>
                </View>
            </ScrollView>
        </>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    logo: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 170
    },
    logoImage: {
        height: 50,
        width: 50,
    },
    logoTitle: {
        color: Colors.darkBlack,
        fontSize: 30,
        fontWeight: '700',
        letterSpacing: 1.5,
        lineHeight: 36,
        paddingTop: 10,
        paddingBottom: 15,
    },
    logoDescription: {
        color: Colors.darkBlack,
        fontSize: 18,
        fontWeight: '500',
        paddingTop: 10,
        paddingBottom: 10,
        marginHorizontal: 40,
        fontStyle: 'italic',
        textAlign: 'center',
        marginBottom: 10,
    },
    containerEmail: {
        paddingHorizontal: 40,
        justifyContent: 'center',
        marginBottom: 30,
    },
    inputContainerEmail: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
    },
    inputEmail: {
        flex: 1, // Takes up remaining space
        height: 50,
    },
    btn: {
        backgroundColor: Colors.logoColor,
        borderRadius: 30,
        paddingVertical: 15,
        marginVertical: 15,
        marginHorizontal: 30,
        alignItems: 'center',
    },
    btnText: {
        color: Colors.white,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600',
    },
});
export default ForgetPasswordScreen

