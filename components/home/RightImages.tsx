import React, { useEffect, useRef } from 'react';
import { View, Dimensions, StyleSheet, Animated } from 'react-native';

const { height } = Dimensions.get('window');

export default function HomeRightImages() {
  const bounce1 = useRef(new Animated.Value(0)).current;
  const bounce2 = useRef(new Animated.Value(0)).current;
  const bounce3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const bounce = (anim: any, delay = 0) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: -8,
            duration: 1200,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 1200,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    bounce(bounce1, 0);
    bounce(bounce2, 300);
    bounce(bounce3, 600);
  }, []);

  return (
    <View style={styles.container}>
      {/* Image 3 - Paling Belakang */}
      <Animated.Image
        source={require('~/assets/seismic/3.png')}
        style={[
          styles.image,
          {
            width: 80,
            height: 80,
            right: 10,
            top: 20,
            zIndex: 1,
            transform: [{ translateY: bounce3 }],
          },
        ]}
        resizeMode="contain"
      />

      {/* Image 1 - Tengah */}
      <Animated.Image
        source={require('~/assets/seismic/1.png')}
        style={[
          styles.image,
          {
            width: 80,
            height: 80,
            right: 60,
            top: 60,
            zIndex: 2,
            transform: [{ translateY: bounce1 }],
          },
        ]}
        resizeMode="contain"
      />

      {/* Image 2 - Paling Depan */}
      <Animated.Image
        source={require('~/assets/seismic/2.png')}
        style={[
          styles.image,
          {
            width: 80,
            height: 80,
            right: 10,
            top: 90,
            zIndex: 4,
            transform: [{ translateY: bounce2 }],
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 180,
    position: 'relative',
  },
  image: {
    position: 'absolute',
    height: undefined,
    aspectRatio: 1,
  },
});
