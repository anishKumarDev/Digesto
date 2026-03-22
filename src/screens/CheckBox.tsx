import { View, Text, StyleSheet, StatusBar, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState, useRef } from 'react';
import { Colors } from '../../constants/Colors'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Animated, {
  FadeIn,
  FadeOut,
  withTiming,
  useAnimatedStyle
} from 'react-native-reanimated'

const CheckBox = ({ label, checked, onPress }) => {
    const rnAnimatedContainerStyle = useAnimatedStyle(() => {
        return {
            backgroundColor: withTiming(checked ? "rgba(239,142,82,0.1)" : "transparent", { duration: 150 }),
            borderColor: withTiming(checked ? Colors.logoColor : Colors.darkGrey, { duration: 150 }),
            paddingLeft: 16,
            paddingRight: checked ? 10 : 16,
        }
    }, [checked])
    const rnTextStyle = useAnimatedStyle(() => {
        return {
            color: withTiming(checked ? Colors.logoColor : Colors.darkGrey, { duration: 150 }),
            paddingLeft: 16,
            paddingRight: checked ? 10 : 16,
        }
    }, [checked])
    const [activeIndex, setActiveIndex] = useState();
    return (
        <Animated.View style={rnAnimatedContainerStyle}>
            <TouchableOpacity
                style={
                    styles.item}
                activeOpacity={0.8}
            >
                <Animated.Text
                    style={
                        [styles.itemText, rnTextStyle]}
                >
                    {label}
                </Animated.Text>
                {
                    checked && (
                        <Animated.View style={{ marginLeft: 8, height: 14, width: 14 }} entering={FadeIn.duration(350)} exiting={FadeOut}>
                            <AntDesign name='checkcircle' size={14} color={Colors.logoColor} />
                        </Animated.View>
                    )
                }

            </TouchableOpacity>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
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
    countryText: {
        fontWeight: '600',
        fontSize: 18,
        paddingHorizontal: 20,
        paddingBottom: 5,
        marginLeft: 10,
    },
});
export default CheckBox