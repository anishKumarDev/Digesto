import { View, Text, StatusBar, StyleSheet, Image, TextInput, TouchableOpacity, ToastAndroid, ScrollView, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Colors } from '../../constants/Colors'
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { registerUser } from '../../authentication/Auth';
import AsyncStorage from '@react-native-async-storage/async-storage';


const SignUpScreen = ({ setIsLogged }) => {
    const navigation = useNavigation();
    const scheme = useColorScheme()

    const placeholderColor = scheme === 'dark' ? '#aaa' : '#666'
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleSignUp = async () => {
        if (!email || !password || !confirmPassword || !userName) {
            ToastAndroid.show('Please fill all the fields', ToastAndroid.SHORT);
            return;
        }
        if (password !== confirmPassword) {
            ToastAndroid.show('Passwords do not match', ToastAndroid.SHORT);
            return;
        }
        try {
            const userCredential = await registerUser(userName, email, password);
            const loginData = {
                username: userName,
                email: userCredential.email,
                rememberMe: rememberMe,
                password: password
            };
            await AsyncStorage.setItem('loginData', JSON.stringify(loginData));
            ToastAndroid.show('You are successfully signed up', ToastAndroid.SHORT);
            setEmail('')
            setPassword('')
            setConfirmPassword('')
            setUserName('')
            //navigation.replace('MyTabs');
            setIsLogged(true);
        } catch (error) {
            ToastAndroid.show(error.message, ToastAndroid.SHORT);
            setEmail('')
            setPassword('')
            setConfirmPassword('')
            setUserName('')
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
                        <Text style={styles.logoDescription}>SignUp to Continue</Text>
                    </View>
                    <View style={styles.containerEmail}>
                        <View style={styles.inputContainerEmail}>
                            <TextInput
                                style={styles.inputEmail}
                                placeholder="User name"
                                value={userName}
                                placeholderTextColor={placeholderColor}
                                onChangeText={setUserName}
                            />
                        </View>
                    </View>
                    <View style={styles.containerEmail}>
                        <View style={styles.inputContainerEmail}>
                            <TextInput
                                style={styles.inputEmail}
                                placeholder="Email"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                placeholderTextColor={placeholderColor}
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                    </View>
                    <View style={styles.containerPassword}>
                        <View style={styles.inputContainerPassword}>
                            <TextInput
                                style={styles.inputpassword}
                                placeholder="Enter Password"
                                secureTextEntry={!isPasswordVisible}
                                placeholderTextColor={placeholderColor}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity
                                style={styles.iconContainer}
                                activeOpacity={0.9}
                                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                            >
                                <Ionicons
                                    name={isPasswordVisible ? "eye-outline" : "eye-off-outline"}
                                    size={24}
                                    color="grey"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.containerConfirmPassword}>
                        <View style={styles.inputContainerPassword}>
                            <TextInput
                                style={styles.inputpassword}
                                placeholder="Confirm Password"
                                placeholderTextColor={placeholderColor}
                                secureTextEntry={!isPasswordVisible}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                            />
                            <TouchableOpacity
                                style={styles.iconContainer}
                                activeOpacity={0.9}
                                onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                            >
                                <Ionicons
                                    name={isPasswordVisible ? "eye-outline" : "eye-off-outline"}
                                    size={24}
                                    color="grey"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.rememberForgetCOntainer}>
                        <View>
                            <TouchableOpacity
                                style={styles.checkboxContainer}
                                onPress={() => setRememberMe(!rememberMe)}
                                activeOpacity={0.7}
                            >
                                <MaterialCommunityIcons
                                    name={rememberMe ? "checkbox-marked" : "checkbox-blank-outline"}
                                    size={24}
                                    color={rememberMe ? "#4630EB" : "#555"}
                                />
                                <Text style={styles.rememberMeText}>Remember Me</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.btn}
                        activeOpacity={0.8}
                        onPress={handleSignUp}
                    >
                        <Text style={styles.btnText}>SIGNUP</Text>

                    </TouchableOpacity>
                    <View style={styles.signUpContainer}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => navigation.goBack()}
                        >
                            <Text style={styles.signUpAccount}>Already have an account? <Text style={styles.signUpText}> Log In</Text></Text>
                        </TouchableOpacity>
                    </View>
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
        fontSize: 20,
        fontWeight: '400',
        lineHeight: 36,
        paddingTop: 10,
        paddingBottom: 10,
    },
    containerUserName: {
        paddingHorizontal: 40,
        justifyContent: 'center',
        marginBottom: 30,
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
    containerPassword: {
        paddingHorizontal: 40,
        justifyContent: 'center',
        marginBottom: 30,
    },
    inputContainerPassword: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
    },
    inputpassword: {
        flex: 1, // Takes up remaining space
        height: 50,
    },
    containerConfirmPassword: {
        paddingHorizontal: 40,
        justifyContent: 'center',
    },
    iconContainer: {
        padding: 5,
    },
    rememberForgetCOntainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 20,
        marginLeft: 40,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginVertical: 10,
    },
    rememberMeText: {
        marginLeft: 8,
        fontSize: 16,
        color: Colors.black,
    },
    forgetPassword: {
        marginLeft: 80,
        fontSize: 16,
        color: Colors.black,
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
    signUpContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.white,
        marginTop: 20,
    },
    signUpAccount: {
        color: Colors.darkBlack,
        fontSize: 16,
    },
    signUpText: {
        color: Colors.darkBlack,
        fontSize: 16,
        fontWeight: 'bold'
    },
});
export default SignUpScreen

