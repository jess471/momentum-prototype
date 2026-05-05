import React, { useEffect, useRef } from "react";
import { Animated, View, Text } from "react-native";

interface SignalPulseProps {
  isActive: boolean;
}

/**
 * The Signal — a live indicator of student engagement.
 *
 * This is the core of the MOMENTUM system's counselor-side value:
 * agents see a dashboard of student signals. As signals go quiet,
 * they trigger automated outreach prompts — turning gamification
 * into a proactive support workflow, not just a points system.
 */
export default function SignalPulse({ isActive }: SignalPulseProps) {
  const ringScale = useRef(new Animated.Value(1)).current;
  const ringOpacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (!isActive) return;

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ringScale, {
            toValue: 2.2,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(ringOpacity, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 1, duration: 0, useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0.5, duration: 0, useNativeDriver: true }),
        ]),
      ])
    );

    pulse.start();
    return () => pulse.stop();
  }, [isActive]);

  const color = isActive ? "#7C6FF7" : "#6E6B90";

  return (
    <View style={{ alignItems: "center", justifyContent: "center", width: 44, height: 44 }}>
      {/* Animated ring */}
      {isActive && (
        <Animated.View
          style={{
            position: "absolute",
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: color,
            opacity: ringOpacity,
            transform: [{ scale: ringScale }],
          }}
        />
      )}
      {/* Core dot */}
      <View
        style={{
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: color,
        }}
      />
      <Text style={{ color, fontSize: 9, marginTop: 3, fontWeight: "600", letterSpacing: 0.5 }}>
        {isActive ? "LIVE" : "QUIET"}
      </Text>
    </View>
  );
}
