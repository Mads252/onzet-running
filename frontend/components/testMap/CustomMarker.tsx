import React, { useEffect, useRef } from "react";
import { StyleSheet, View, Animated, Easing } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";

const CustomMarker = () => {
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 1600,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    );

    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  const scale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2.5],
  });

  const opacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0],
  });

  return (
    <View style={styles.marker}>
      {/* Pulse */}
      <Animated.View
        style={[
          styles.pulse,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      />

      <Svg width={24} height={24} viewBox="0 0 15 15">
        <Defs>
          <LinearGradient
            id="gradient"
            x1="7.5"
            y1="1.7"
            x2="7.5"
            y2="13.3"
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0%" stopColor="#CF414B" />
            <Stop offset="100%" stopColor="#852170" />
          </LinearGradient>
        </Defs>

        {/* outer ring (contrast on dark map) */}
        <Circle cx="7.5" cy="7.5" r="7.5" fill="#E7E7E7" />

        {/* main marker */}
        <Circle cx="7.5" cy="7.5" r="5.5" fill="url(#gradient)" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  marker: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  pulse: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#CF414B",
  },
  heading: {
    position: "absolute",
    top: 8,
  },
});

export default CustomMarker;
