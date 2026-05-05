import React, { useRef, useEffect } from "react";
import { Animated, View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Badge } from "../data/mockData";

interface BadgeCardProps {
  badge: Badge;
  index: number;
}

export default function BadgeCard({ badge, index }: BadgeCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  // Shimmer for special comeback card
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();

    if (badge.isComeback) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
          Animated.timing(shimmerAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
        ])
      ).start();
    }
  }, []);

  if (badge.isComeback && badge.earned) {
    return (
      <Animated.View
        style={[
          styles.wrapper,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <LinearGradient
          colors={["#2D1B69", "#1B3D6B", "#2D1B69"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.comebackCard}
        >
          <Animated.View
            style={[
              styles.shimmerOverlay,
              {
                opacity: shimmerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.2],
                }),
              },
            ]}
          />
          <Text style={styles.comebackEmoji}>{badge.emoji}</Text>
          <Text style={styles.comebackTitle}>{badge.name}</Text>
          <Text style={styles.comebackDate}>{badge.date}</Text>
          <View style={styles.comebackPill}>
            <Text style={styles.comebackPillText}>Special</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <View style={[styles.card, !badge.earned && styles.cardLocked]}>
        <Text style={[styles.emoji, !badge.earned && styles.emojiLocked]}>
          {badge.earned ? badge.emoji : "🔒"}
        </Text>
        <Text style={[styles.name, !badge.earned && styles.nameLocked]} numberOfLines={2}>
          {badge.name}
        </Text>
        {badge.earned && badge.date ? (
          <Text style={styles.date}>{badge.date}</Text>
        ) : !badge.earned ? (
          <Text style={styles.locked}>Locked</Text>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "30%", margin: "1.5%" },
  card: {
    backgroundColor: "#151828",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E2135",
    minHeight: 110,
    justifyContent: "center",
  },
  cardLocked: { opacity: 0.45 },
  emoji: { fontSize: 28, marginBottom: 6 },
  emojiLocked: { fontSize: 22 },
  name: { color: "#EEEAF8", fontSize: 11, fontWeight: "600", textAlign: "center", lineHeight: 15 },
  nameLocked: { color: "#6E6B90" },
  date: { color: "#6E6B90", fontSize: 10, marginTop: 4 },
  locked: { color: "#6E6B90", fontSize: 10, marginTop: 4 },
  // Comeback card styles
  comebackCard: {
    borderRadius: 16, padding: 18, alignItems: "center",
    borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.4)",
    minHeight: 130, justifyContent: "center", overflow: "hidden",
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  comebackEmoji: { fontSize: 34, marginBottom: 6 },
  comebackTitle: {
    color: "#fff", fontSize: 12, fontWeight: "800",
    textAlign: "center", letterSpacing: 0.3, lineHeight: 16,
  },
  comebackDate: { color: "rgba(168, 164, 232, 0.7)", fontSize: 10, marginTop: 4 },
  comebackPill: {
    marginTop: 8, backgroundColor: "rgba(255, 179, 68, 0.2)",
    borderRadius: 100, paddingHorizontal: 8, paddingVertical: 3,
    borderWidth: 1, borderColor: "rgba(255, 179, 68, 0.4)",
  },
  comebackPillText: { color: "#FFB344", fontSize: 9, fontWeight: "700", letterSpacing: 1 },
});
