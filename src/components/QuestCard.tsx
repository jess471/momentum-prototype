import React, { useRef, useEffect } from "react";
import { Animated, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Quest } from "../data/mockData";

interface QuestCardProps {
  quest: Quest;
  index: number;
}

export default function QuestCard({ quest, index }: QuestCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 120,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 120,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const progressPercent = (quest.progress / quest.total) * 100;

  return (
    <Animated.View
      style={[styles.wrapper, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
    >
      <View style={[styles.card, quest.completed && styles.cardCompleted]}>
        {/* Top row */}
        <View style={styles.topRow}>
          <View style={styles.pillarTag}>
            <Text style={styles.pillarEmoji}>{quest.pillarEmoji}</Text>
            <Text style={styles.pillarText}>{quest.pillar}</Text>
          </View>
          <View style={[styles.xpBadge, quest.completed && styles.xpBadgeCompleted]}>
            <Text style={[styles.xpText, quest.completed && styles.xpTextCompleted]}>
              {quest.completed ? "✓" : "+"}{quest.xpReward} XP
            </Text>
          </View>
        </View>

        {/* Title & desc */}
        <Text style={[styles.title, quest.completed && styles.titleCompleted]}>
          {quest.title}
        </Text>
        <Text style={styles.desc}>{quest.description}</Text>

        {/* Progress */}
        {quest.completed ? (
          <View style={styles.completedRow}>
            <LinearGradient
              colors={["#34D399", "#10B981"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.completedBar}
            >
              <Text style={styles.completedText}>
                ✓ Completed {quest.completedDate}
              </Text>
            </LinearGradient>
          </View>
        ) : (
          <View style={styles.progressSection}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>
                {quest.progress}/{quest.total} completed
              </Text>
              <Text style={styles.progressPct}>{Math.round(progressPercent)}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressPercent}%` as any }]} />
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginHorizontal: 20, marginBottom: 14 },
  card: {
    backgroundColor: "#151828",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1E2135",
  },
  cardCompleted: {
    borderColor: "rgba(52, 211, 153, 0.25)",
    backgroundColor: "rgba(52, 211, 153, 0.04)",
  },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  pillarTag: {
    flexDirection: "row", alignItems: "center", gap: 6,
    backgroundColor: "#1E2135", borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4,
  },
  pillarEmoji: { fontSize: 12 },
  pillarText: { color: "#A8A4E8", fontSize: 11, fontWeight: "600" },
  xpBadge: {
    backgroundColor: "rgba(124, 111, 247, 0.15)",
    borderRadius: 100, paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: "rgba(124, 111, 247, 0.25)",
  },
  xpBadgeCompleted: {
    backgroundColor: "rgba(52, 211, 153, 0.15)",
    borderColor: "rgba(52, 211, 153, 0.3)",
  },
  xpText: { color: "#7C6FF7", fontSize: 11, fontWeight: "700" },
  xpTextCompleted: { color: "#34D399" },
  title: { color: "#EEEAF8", fontSize: 16, fontWeight: "700", marginBottom: 6, lineHeight: 22 },
  titleCompleted: { color: "#A8A4E8" },
  desc: { color: "#6E6B90", fontSize: 13, lineHeight: 20, marginBottom: 16 },
  completedRow: { borderRadius: 10, overflow: "hidden" },
  completedBar: { paddingVertical: 10, paddingHorizontal: 14, alignItems: "center" },
  completedText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  progressSection: {},
  progressLabelRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  progressLabel: { color: "#6E6B90", fontSize: 12 },
  progressPct: { color: "#7C6FF7", fontSize: 12, fontWeight: "600" },
  progressTrack: { height: 6, backgroundColor: "#1E2135", borderRadius: 999, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#7C6FF7", borderRadius: 999 },
});
