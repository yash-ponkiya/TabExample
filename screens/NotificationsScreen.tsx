import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Notifications = () => {
  return (
    <SafeAreaView style={{alignSelf:'center',justifyContent:'center',flex:1}}>
      <Text style={{fontWeight:'700'}}>Notifications</Text>
    </SafeAreaView>
  )
}

export default Notifications

const styles = StyleSheet.create({})