import React, { useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Animated,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type AnimationCallback = (value: number) => void;

const ProfileScreen = () => {
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  const startAnimation = (callback?: AnimationCallback) => {
    loopRef.current?.stop();
    position.stopAnimation();

    loopRef.current = Animated.loop(
      Animated.sequence([
        Animated.spring(position, {
          toValue: { x: 120, y: 150 },
          useNativeDriver: true,
        }),
        Animated.spring(position, {
          toValue: { x: 0, y: 300 },
          useNativeDriver: true,
        }),
        Animated.spring(position, {
          toValue: { x: -120, y: 150 },
          useNativeDriver: true,
        }),
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true,
        }),
      ])
    );

    loopRef.current.start(() => {
      callback?.(1);
    });
  };

  const stopAnimation = (callback?: AnimationCallback) => {
    loopRef.current?.stop();
    position.stopAnimation();

    callback?.(1);
  };

  const resetAnimation = (callback?: AnimationCallback) => {

    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
      // friction: 6,
      // tension: 80,
    }).start(() => {
      callback?.(1);
    });
  };

  useEffect(() => {
    startAnimation();
    return () => loopRef.current?.stop();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topButtons}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => startAnimation()}
        >
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'red' }]}
          onPress={() => stopAnimation()}
        >
          <Text style={styles.buttonText}>Stop</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'orange' }]}
          onPress={() =>
            resetAnimation()
          }
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.centerArea}>
        <Animated.View
          style={[
            styles.box,
            { transform: position.getTranslateTransform() },
          ]}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topButtons: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    paddingTop: 10,
    paddingHorizontal: 10,
    alignSelf: 'center',
  },

  centerArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  box: {
    width: 80,
    height: 80,
    backgroundColor: 'dodgerblue',
    borderRadius: 40,
  },

  button: {
    width: 120,
    height: 45,
    backgroundColor: 'green',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
