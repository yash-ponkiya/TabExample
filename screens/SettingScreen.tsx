import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  Animated,
  PanResponder,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingScreen = () => {
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderMove: (evt, gestureState) => {
        pan.setValue({
          x: gestureState.dx,
          y: gestureState.dy,
        });
      },

      onPanResponderRelease: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
          // friction: 0,
          // tension: 0,
          
        }).start();
      },
    })
  ).current;

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.box,
          { transform: pan.getTranslateTransform() },
        ]}
      />

      {/* <Text style={styles.text}>SettingScreen</Text> */}
    </SafeAreaView>
  );
};

export default SettingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    width: 80,
    height: 80,
    backgroundColor: 'dodgerblue',
    borderRadius: 12,
    marginBottom: 20,
  },

  text: {
    fontSize: 20,
    fontWeight: '600',
  },
});
