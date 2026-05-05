import React, { useEffect, useRef } from "react";
import { Animated, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface XPBarProps {
  current: number;
  max: number;
}

export default function XPBar({ current, max }: XPBarProps) {
  const widthAnim = useRef(new Animated.Value(0)).current;
  const percentage = Math.min((current / max) * 100, 100);

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: percentage,
      duration: 1400,
      delay: 400,
      useNativeDriver: false,
    }).start();
  }, [percentage]);

  const animatedWidth = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { width: animatedWidth }]}>
        <LinearGradient
          colors={["#7C6FF7", "#3DD6F5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 8,
    backgroundColor: "#1E2135",
    borderRadius: 999,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
    overflow: "hidden",
  },
});
