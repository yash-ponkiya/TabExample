import { Animated, Image, StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React, { useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const HomeScreen = () => {
  const faidAnim = useRef(new Animated.Value(0)).current;
  const fainIn = () => {
    Animated.timing(faidAnim, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: true
    }).start();
  };
  const fainOut = () => {
    Animated.timing(faidAnim, {
      toValue: 0,
      duration: 5000,
      useNativeDriver: true
    }).start();
  };
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
            styles.fidcointer,
            {
              opacity: faidAnim,
            },
          ]}>
            <Image source={require('../src/images/demo.jpg')}
              style={
                styles.animImage
              }
            />
    </Animated.View>
    <TouchableOpacity style={styles.buttonAnim} onPress={fainIn}>
      <Text style={styles.buttonAnimText}>Fade In</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.buttonAnim} onPress={fainOut}>
      <Text style={styles.buttonAnimText}>Fade Out</Text>
    </TouchableOpacity>
    </SafeAreaView >
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
  },
  fidcointer: {
    padding: 20,
    backgroundColor: 'powderblue',
    marginBottom:5
  },
  fidText:{
    fontSize:50,
  },
  buttonAnim:{
    borderWidth:1,
    marginBottom:3,
    height:50,
    width:150,
    justifyContent:'space-evenly',
    alignItems:'center',
    backgroundColor:'red',
    borderRadius:20
  },
  buttonAnimText:{
    color:'white',
    fontWeight:'bold'
  },
  animImage:{
    height:250,
    width:150
  }
});
