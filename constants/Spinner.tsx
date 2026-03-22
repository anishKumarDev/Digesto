import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'

const Spinner = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#FF6B00" />
            <Text style={{ marginTop: 10 }}>Loading...</Text>
        </View>
    )
}

export default Spinner